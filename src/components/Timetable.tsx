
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
  isMockTest?: boolean;
  mockTestRange?: {
    start: number;
    end: number;
  };
  items: Array<{
    subject: string;
    topic: string;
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
        className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6"
      >
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-cat-dark dark:text-white">
            Your Personalized CAT Preparation Timetable
          </h3>
          <p className="text-cat-lighter dark:text-gray-300 mt-1">
            Based on your comfort levels and time constraints
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="glass rounded-xl p-4 dark:bg-gray-700">
            <p className="text-sm text-cat-lighter dark:text-gray-300">Total Days Available</p>
            <p className="text-2xl font-medium dark:text-white">{data.totalDays} days</p>
          </div>
          <div className="glass rounded-xl p-4 dark:bg-gray-700">
            <p className="text-sm text-cat-lighter dark:text-gray-300">Rest Days</p>
            <p className="text-2xl font-medium dark:text-white">{data.restDays} days</p>
          </div>
          <div className="glass rounded-xl p-4 dark:bg-gray-700">
            <p className="text-sm text-cat-lighter dark:text-gray-300">Content Study</p>
            <p className="text-2xl font-medium dark:text-white">{data.contentDays} days</p>
          </div>
          <div className="glass rounded-xl p-4 dark:bg-gray-700">
            <p className="text-sm text-cat-lighter dark:text-gray-300">Mock Tests & Revision</p>
            <p className="text-2xl font-medium dark:text-white">{data.mockTestDays} days</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700 mb-6">
          <table className="w-full border-collapse">
            <thead className="bg-cat-gray dark:bg-gray-700">
              <tr>
                <th className="p-3 text-left font-medium text-sm dark:text-white">Section</th>
                <th className="p-3 text-center font-medium text-sm dark:text-white">Days</th>
                <th className="p-3 text-center font-medium text-sm dark:text-white">Video (hrs)</th>
                <th className="p-3 text-center font-medium text-sm dark:text-white">Practice (hrs)</th>
                <th className="p-3 text-center font-medium text-sm dark:text-white">Hrs/Day</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Verbal Ability (VA)</td>
                <td className="p-3 text-center dark:text-white">{data.va.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.va.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.va.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.va.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Reading Comprehension (RC)</td>
                <td className="p-3 text-center dark:text-white">{data.rc.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.rc.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.rc.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.rc.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Data Interpretation (DI)</td>
                <td className="p-3 text-center dark:text-white">{data.di.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.di.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.di.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.di.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Logical Reasoning (LR)</td>
                <td className="p-3 text-center dark:text-white">{data.lr.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.lr.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.lr.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.lr.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Arithmetic</td>
                <td className="p-3 text-center dark:text-white">{data.arithmetic.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.arithmetic.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.arithmetic.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.arithmetic.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Algebra</td>
                <td className="p-3 text-center dark:text-white">{data.algebra.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.algebra.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.algebra.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.algebra.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Geometry</td>
                <td className="p-3 text-center dark:text-white">{data.geometry.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.geometry.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.geometry.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.geometry.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Modern Maths</td>
                <td className="p-3 text-center dark:text-white">{data.modernMaths.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.modernMaths.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.modernMaths.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.modernMaths.hoursPerDay}</td>
              </tr>
              <tr className="border-t border-gray-100 dark:border-gray-700">
                <td className="p-3 font-medium dark:text-white">Number System</td>
                <td className="p-3 text-center dark:text-white">{data.numberSystem.daysAllocated}</td>
                <td className="p-3 text-center dark:text-white">{data.numberSystem.videoDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.numberSystem.homeworkDuration}</td>
                <td className="p-3 text-center dark:text-white">{data.numberSystem.hoursPerDay}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 className="text-lg font-semibold mb-4 flex items-center dark:text-white">
          <Calendar className="mr-2 dark:text-white" size={20} />
          Day-by-Day Calendar Schedule
        </h4>

        <div className="space-y-4 mb-6">
          {data.calendarSchedule.map((day) => (
            <div key={day.day} className="glass rounded-xl p-4 dark:bg-gray-700">
              {day.isMockTest && day.mockTestRange ? (
                <>
                  <h5 className="text-lg font-semibold mb-3 dark:text-white">
                    Day {day.mockTestRange.start} to Day {day.mockTestRange.end}
                  </h5>
                  <p className="p-4 rounded-lg bg-white dark:bg-gray-600 shadow-sm dark:text-white">
                    Mock Tests & Revision Period
                  </p>
                </>
              ) : (
                <>
                  <h5 className="text-lg font-semibold mb-3 dark:text-white">Day {day.day}</h5>
                  
                  {day.items.length > 0 ? (
                    <ul className="space-y-3">
                      {day.items.map((item, i) => (
                        <li 
                          key={i} 
                          className="flex items-center p-4 rounded-lg bg-white dark:bg-gray-600 shadow-sm"
                        >
                          <div className="flex-1">
                            <p className="font-medium dark:text-white">{item.topic}</p>
                            <p className="text-xs text-cat-lighter dark:text-gray-300">
                              {item.subject}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-cat-lighter dark:text-gray-300 italic">Rest day or mock test preparation</p>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="text-sm text-cat-lighter dark:text-gray-300">
          <p className="mb-1">
            <span className="font-medium text-cat-dark dark:text-white">Note:</span> This timetable is a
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
