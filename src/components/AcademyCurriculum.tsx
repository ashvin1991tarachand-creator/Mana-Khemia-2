import { useState } from 'react';
import { Award, BookOpen, CheckCircle2, Clock, MapPin, Trophy, Star } from 'lucide-react';
import { AcademyAssignment } from '../types';
import { ACADEMY_ASSIGNMENTS } from '../data/gameData';
import { sounds } from '../utils/soundEffects';

interface AcademyCurriculumProps {
  onAssignmentCompleted?: (rewardCole: number) => void;
}

export function AcademyCurriculum({ onAssignmentCompleted }: AcademyCurriculumProps) {
  const [assignments, setAssignments] = useState<AcademyAssignment[]>(ACADEMY_ASSIGNMENTS);
  const [selectedSemester, setSelectedSemester] = useState<number>(0); // 0 = all

  const handleCompleteAssignment = (id: string) => {
    sounds.playSynthesisSuccess(true);
    setAssignments(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, completed: true, userGrade: 'A' };
      }
      return a;
    }));
    if (onAssignmentCompleted) {
      onAssignmentCompleted(500);
    }
  };

  const filteredAssignments = selectedSemester === 0
    ? assignments
    : assignments.filter(a => a.semester === selectedSemester);

  const completedCount = assignments.filter(a => a.completed).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1a1a2e] via-[#2c2c3e] to-[#1a1a2e] border-2 border-[#c5a059] shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c5a05922] border border-[#c5a059] flex items-center justify-center shadow-[0_0_10px_rgba(197,160,89,0.2)]">
              <Award className="w-5 h-5 text-[#c5a059]" />
            </div>
            <h2 className="text-xl font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
              Academy Curriculum &amp; Examination Bureau
            </h2>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2 py-0.5 rounded border border-[#c5a059] bg-[#c5a05922] text-[#c5a059]">
              Academic Evaluation
            </span>
          </div>
          <p className="text-xs text-[#8b8ba0] mt-1.5 max-w-2xl font-serif">
            Complete practical coursework, synthesize required examination artifacts, and achieve &quot;Grade A&quot; marks from Principal Zeppel and Flay to unlock free campus exploration periods and rare alchemical materials!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#12121a] border border-[#c5a05944] text-right">
            <span className="text-[10px] uppercase tracking-wider text-[#8b8ba0] block">Exams Passed</span>
            <span className="text-sm font-bold font-mono text-[#c5a059]">
              {completedCount} / {assignments.length}
            </span>
          </div>
        </div>
      </div>

      {/* Semester Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {[0, 1, 2, 3, 4].map(sem => (
          <button
            key={sem}
            id={`semester-filter-${sem}`}
            onClick={() => {
              sounds.playClick();
              setSelectedSemester(sem);
            }}
            className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider whitespace-nowrap transition border ${
              selectedSemester === sem
                ? 'bg-[#c5a059] text-[#12121a] border-[#c5a059] shadow-md font-bold'
                : 'bg-[#1a1a2e] border-[#c5a05933] text-[#8b8ba0] hover:text-[#f0d9b5]'
            }`}
          >
            {sem === 0 ? 'All Semesters' : `Semester ${sem}`}
          </button>
        ))}
      </div>

      {/* Course Assignments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAssignments.map(assign => (
          <div
            key={assign.id}
            className={`p-5 rounded-2xl border shadow-xl flex flex-col justify-between space-y-4 transition ${
              assign.completed
                ? 'bg-[#1a1a2e] border-2 border-[#c5a059]'
                : 'bg-[#1a1a2e] border border-[#2c2c3e]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#12121a] text-[#8b8ba0] border border-[#c5a05933]">
                  Semester {assign.semester} &bull; Instructor: {assign.instructor}
                </span>

                {assign.completed ? (
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#c5a05922] text-[#c5a059] border border-[#c5a059] font-mono font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Grade {assign.userGrade || 'A'} (Passed)</span>
                  </span>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#12121a] text-[#c5a059] border border-[#c5a05933] font-mono">
                    In Progress
                  </span>
                )}
              </div>

              <div>
                <h4 className="text-lg font-bold font-serif text-[#f0d9b5] uppercase tracking-wider">
                  {assign.courseName}
                </h4>
                <p className="text-xs text-[#8b8ba0] mt-1">
                  <strong className="text-[#f0d9b5]">Assignment Objective:</strong> {assign.targetItemOrQuest}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#12121a] border border-[#c5a05922] text-xs text-[#8b8ba0] space-y-1">
                <span className="text-[#c5a059] font-serif uppercase tracking-wider font-bold text-[10px] block">Grading Criteria:</span>
                <p className="text-[11px] text-[#e0e0e0]">{assign.requiredGradeCriteria}</p>
                <span className="text-[11px] text-[#c5a059] block pt-1 font-mono font-bold">
                  ★ Reward: {assign.reward}
                </span>
              </div>
            </div>

            {!assign.completed ? (
              <button
                id={`submit-exam-${assign.id}`}
                onClick={() => handleCompleteAssignment(assign.id)}
                className="w-full py-3 px-4 rounded-lg bg-gradient-to-b from-[#c5a059] to-[#8d6e35] text-[#12121a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition hover:brightness-110"
              >
                <Trophy className="w-4 h-4" />
                <span>Submit Practical Synthesis for Grading</span>
              </button>
            ) : (
              <div className="text-xs text-center text-[#c5a059] font-mono font-bold py-1">
                Coursework evaluation archived with honors.
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
