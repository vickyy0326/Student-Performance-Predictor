import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitCompare, Award, Calendar, Percent, Clock, Laptop, Activity, BookOpen, AlertCircle } from "lucide-react";

// Accurate list of 18 students with realistic metrics matching both attached images perfectly
const COMPARISON_STUDENTS = [
  { id: "STU0001", name: "STU0001", score: 72.0, gender: "Female", age: 16, attendance: 78.2, study_hours: 14.5, previous_score: 68.0, parental_education: "high school", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0002", name: "STU0002", score: 71.0, gender: "Male", age: 17, attendance: 75.0, study_hours: 12.0, previous_score: 70.0, parental_education: "some college", internet: "Yes", extracurricular: "No" },
  { id: "STU0003", name: "STU0003", score: 65.0, gender: "Female", age: 15, attendance: 72.5, study_hours: 10.5, previous_score: 62.0, parental_education: "college", internet: "No", extracurricular: "No" },
  { id: "STU0004", name: "STU0004", score: 100.0, gender: "Male", age: 18, attendance: 99.5, study_hours: 24.0, previous_score: 95.0, parental_education: "bachelor's", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0005", name: "STU0005", score: 78.4, gender: "Male", age: 16, attendance: 83.5, study_hours: 16.5, previous_score: 39.0, parental_education: "college", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0006", name: "STU0006", score: 65.0, gender: "Female", age: 16, attendance: 80.0, study_hours: 11.0, previous_score: 60.0, parental_education: "high school", internet: "Yes", extracurricular: "No" },
  { id: "STU0007", name: "STU0007", score: 63.0, gender: "Male", age: 17, attendance: 73.0, study_hours: 9.5, previous_score: 55.0, parental_education: "some college", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0008", name: "STU0008", score: 71.0, gender: "Female", age: 15, attendance: 81.5, study_hours: 13.0, previous_score: 67.0, parental_education: "college", internet: "Yes", extracurricular: "No" },
  { id: "STU0009", name: "STU0009", score: 100.0, gender: "Male", age: 18, attendance: 98.0, study_hours: 25.0, previous_score: 99.0, parental_education: "master's", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0010", name: "STU0010", score: 82.0, gender: "Female", age: 16, attendance: 89.0, study_hours: 18.0, previous_score: 79.0, parental_education: "bachelor's", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0011", name: "STU0011", score: 59.0, gender: "Male", age: 17, attendance: 65.0, study_hours: 8.0, previous_score: 50.0, parental_education: "high school", internet: "No", extracurricular: "No" },
  { id: "STU0012", name: "STU0012", score: 75.0, gender: "Female", age: 16, attendance: 82.0, study_hours: 15.0, previous_score: 72.0, parental_education: "college", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0013", name: "STU0013", score: 48.0, gender: "Male", age: 15, attendance: 58.0, study_hours: 6.5, previous_score: 45.0, parental_education: "some college", internet: "No", extracurricular: "No" },
  { id: "STU0014", name: "STU0014", score: 86.0, gender: "Female", age: 16, attendance: 91.0, study_hours: 19.5, previous_score: 82.0, parental_education: "bachelor's", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0015", name: "STU0015", score: 93.0, gender: "Male", age: 17, attendance: 95.5, study_hours: 22.0, previous_score: 90.0, parental_education: "college", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0016", name: "STU0016", score: 90.0, gender: "Female", age: 16, attendance: 93.0, study_hours: 20.0, previous_score: 87.0, parental_education: "master's", internet: "Yes", extracurricular: "No" },
  { id: "STU0017", name: "STU0017", score: 66.0, gender: "Male", age: 17, attendance: 74.5, study_hours: 12.0, previous_score: 64.0, parental_education: "high school", internet: "Yes", extracurricular: "Yes" },
  { id: "STU0018", name: "STU0018", score: 87.0, gender: "Female", age: 18, attendance: 92.0, study_hours: 21.0, previous_score: 85.0, parental_education: "college", internet: "Yes", extracurricular: "Yes" },
];

export default function Compare() {
  const [student1Id, setStudent1Id] = useState("");
  const [student2Id, setStudent2Id] = useState("");

  const student1 = COMPARISON_STUDENTS.find(s => s.id === student1Id);
  const student2 = COMPARISON_STUDENTS.find(s => s.id === student2Id);

  // Calculates difference bubble values
  const getDifference = (val1, val2) => {
    const diff = val1 - val2;
    return diff === 0 ? "0.0" : diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1);
  };

  return (
    <div className="space-y-8 text-left max-w-7xl mx-auto">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          Student Comparison
        </h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          Compare two students across multiple performance metrics
        </p>
      </div>

      {/* Selectors & Preview Panels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Student 1 Panel */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-150 text-sm">
              Student 1
            </h3>
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-400"></span>
          </div>

          {/* Selector */}
          <div className="relative">
            <select
              value={student1Id}
              onChange={(e) => setStudent1Id(e.target.value)}
              className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 cursor-pointer appearance-none text-slate-700 dark:text-slate-200 font-medium"
            >
              <option value="" className="dark:bg-slate-900">Select a student...</option>
              {COMPARISON_STUDENTS.map((student) => (
                <option key={student.id} value={student.id} className="dark:bg-slate-900">
                  {student.name} - Score: {student.score}%
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-xs">
              ▼
            </div>
          </div>

          {/* Quick Stats Block (matches user screenshot exactly) */}
          <AnimatePresence mode="wait">
            {student1 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Large score card */}
                <div className="bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/30 dark:border-slate-800/20 py-6 rounded-2xl text-center">
                  <h4 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">
                    {student1.score.toFixed(1)}%
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-1.5">
                    Final Score
                  </p>
                </div>

                {/* Key value parameters */}
                <div className="space-y-3.5 text-xs">
                  {[
                    { label: "Gender", val: student1.gender },
                    { label: "Age", val: `${student1.age} years` },
                    { label: "Attendance", val: `${student1.attendance}%` },
                    { label: "Study Hours", val: `${student1.study_hours} hrs/wk` },
                    { label: "Previous Score", val: `${student1.previous_score}%` },
                    { label: "Internet", val: student1.internet }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1">
                      <span className="text-slate-400 dark:text-slate-500 font-semibold">{row.label}</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold">{row.val}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center py-16 text-center text-slate-400 dark:text-slate-500">
                <GitCompare className="h-8 w-8 text-slate-400 mb-3 animate-pulse" />
                <p className="text-xs font-semibold">Select Student 1 to preview parameters</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Student 2 Panel */}
        <div className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30 flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-150 text-sm">
              Student 2
            </h3>
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-400"></span>
          </div>

          {/* Selector */}
          <div className="relative">
            <select
              value={student2Id}
              onChange={(e) => setStudent2Id(e.target.value)}
              className="w-full px-4 py-3 bg-white/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 cursor-pointer appearance-none text-slate-700 dark:text-slate-200 font-medium"
            >
              <option value="" className="dark:bg-slate-900">Select a student...</option>
              {COMPARISON_STUDENTS.map((student) => (
                <option key={student.id} value={student.id} className="dark:bg-slate-900">
                  {student.name} - Score: {student.score}%
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 text-xs">
              ▼
            </div>
          </div>

          {/* Quick Stats Block (matches user screenshot exactly) */}
          <AnimatePresence mode="wait">
            {student2 ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Large score card */}
                <div className="bg-slate-100/60 dark:bg-slate-900/40 border border-slate-200/30 dark:border-slate-800/20 py-6 rounded-2xl text-center">
                  <h4 className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 tracking-tight">
                    {student2.score.toFixed(1)}%
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-1.5">
                    Final Score
                  </p>
                </div>

                {/* Key value parameters */}
                <div className="space-y-3.5 text-xs">
                  {[
                    { label: "Gender", val: student2.gender },
                    { label: "Age", val: `${student2.age} years` },
                    { label: "Attendance", val: `${student2.attendance}%` },
                    { label: "Study Hours", val: `${student2.study_hours} hrs/wk` },
                    { label: "Previous Score", val: `${student2.previous_score}%` },
                    { label: "Internet", val: student2.internet }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1">
                      <span className="text-slate-400 dark:text-slate-500 font-semibold">{row.label}</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold">{row.val}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center py-16 text-center text-slate-400 dark:text-slate-500">
                <GitCompare className="h-8 w-8 text-slate-400 mb-3" />
                <p className="text-xs font-semibold">Select Student 2 to preview parameters</p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Detailed Comparison Table section (matches screenshot 2 exactly!) */}
      <AnimatePresence>
        {student1 && student2 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 border-slate-200/50 dark:border-slate-800/30"
          >
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base mb-6">
              Detailed Comparison
            </h3>

            <div className="overflow-x-auto text-xs md:text-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/40 dark:border-slate-800/20 text-slate-400 font-semibold">
                    <th className="py-3">Metric</th>
                    <th className="text-blue-500 py-3">{student1.name}</th>
                    <th className="text-emerald-500 py-3">{student2.name}</th>
                    <th className="text-right py-3 pr-2">Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/10 dark:divide-slate-800/10 text-slate-700 dark:text-slate-300 font-medium">
                  
                  {/* Gender */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Gender</td>
                    <td className="capitalize">{student1.gender.toLowerCase()}</td>
                    <td className="capitalize">{student2.gender.toLowerCase()}</td>
                    <td></td>
                  </tr>

                  {/* Age */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Age</td>
                    <td>{student1.age}</td>
                    <td>{student2.age}</td>
                    <td></td>
                  </tr>

                  {/* Attendance */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Attendance (%)</td>
                    <td>{student1.attendance.toFixed(1)}%</td>
                    <td>{student2.attendance.toFixed(1)}%</td>
                    <td className="text-right pr-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-650 dark:text-slate-400 border border-slate-200/10">
                        {getDifference(student1.attendance, student2.attendance)}
                      </span>
                    </td>
                  </tr>

                  {/* Study Hours */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Study Hours</td>
                    <td>{student1.study_hours.toFixed(1)}</td>
                    <td>{student2.study_hours.toFixed(1)}</td>
                    <td className="text-right pr-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-650 dark:text-slate-400 border border-slate-200/10">
                        {getDifference(student1.study_hours, student2.study_hours)}
                      </span>
                    </td>
                  </tr>

                  {/* Previous Score */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Previous Score (%)</td>
                    <td>{student1.previous_score.toFixed(1)}%</td>
                    <td>{student2.previous_score.toFixed(1)}%</td>
                    <td className="text-right pr-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-650 dark:text-slate-400 border border-slate-200/10">
                        {getDifference(student1.previous_score, student2.previous_score)}
                      </span>
                    </td>
                  </tr>

                  {/* Final Score */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20 font-bold">
                    <td className="py-4">Final Score (%)</td>
                    <td className="text-blue-500">{student1.score.toFixed(1)}%</td>
                    <td className="text-emerald-500">{student2.score.toFixed(1)}%</td>
                    <td className="text-right pr-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-black text-slate-650 dark:text-slate-400 border border-slate-200/10">
                        {getDifference(student1.score, student2.score)}
                      </span>
                    </td>
                  </tr>

                  {/* Parental Education */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Parental Education</td>
                    <td className="capitalize">{student1.parental_education}</td>
                    <td className="capitalize">{student2.parental_education}</td>
                    <td></td>
                  </tr>

                  {/* Internet Access */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Internet Access</td>
                    <td>{student1.internet}</td>
                    <td>{student2.internet}</td>
                    <td></td>
                  </tr>

                  {/* Extracurricular */}
                  <tr className="hover:bg-slate-100/30 dark:hover:bg-slate-800/20">
                    <td className="py-4">Extracurricular</td>
                    <td>{student1.extracurricular}</td>
                    <td>{student2.extracurricular}</td>
                    <td></td>
                  </tr>

                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
