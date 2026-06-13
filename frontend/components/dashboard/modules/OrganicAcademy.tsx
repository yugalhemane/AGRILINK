'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Play, 
  CheckCircle, 
  Award, 
  BookOpen, 
  ChevronRight, 
  Clock, 
  HelpCircle,
  XCircle,
  Volume2,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface CourseModule {
  id: string;
  title: string;
  duration: string;
  videoUrl: string; // mock video link
  description: string;
  quiz: QuizQuestion[];
}

const MOCK_COURSES: CourseModule[] = [
  {
    id: 'course-1',
    title: 'Introduction to Permaculture & Soil Design',
    duration: '12 min',
    videoUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=640&q=80',
    description: 'Learn the principles of permaculture design to align crops with biological micro-climates, enhance water logging protection naturally, and design polycultures.',
    quiz: [
      {
        question: "What is the primary objective of Permaculture?",
        options: [
          "To use heavy synthetic chemical fertilizers.",
          "To replicate ecosystems existing naturally in design loops.",
          "To clean weed species using heavy chemical spraying."
        ],
        correctAnswer: 1
      },
      {
        question: "Which plant species fixes soil Nitrogen directly?",
        options: [
          "Basmati Rice",
          "Yellow Corn",
          "Legumes / Cowpeas"
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'course-2',
    title: 'Bio-Fertilizers & Compost Formulation',
    duration: '18 min',
    videoUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=640&q=80',
    description: 'Master organic composting. Learn to formulate Panchagavya, Jeevamrutha, and vermicompost to accelerate soil microbial cultures.',
    quiz: [
      {
        question: "What is the key microbial starter in Jeevamrutha?",
        options: [
          "Cow dung and cow urine culture",
          "Chemical Urea crystals",
          "Muriate of potash"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'course-3',
    title: 'Natural Pest Management (NPM) Techniques',
    duration: '15 min',
    videoUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&w=640&q=80',
    description: 'Avoid chemical residue. Build biological control agents using neem kernel extract, chili-garlic solutions, and pheromone insect traps.',
    quiz: [
      {
        question: "Which extract serves as the active component in organic neem pesticide?",
        options: [
          "Chlorpyrifos",
          "Azadirachtin",
          "Glyphosate"
        ],
        correctAnswer: 1
      }
    ]
  }
];

const OrganicAcademy = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseModule>(MOCK_COURSES[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [completedCourses, setCompletedCourses] = useState<string[]>([]);

  const handleAnswerSelect = (optionIdx: number) => {
    setSelectedAnswer(optionIdx);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === selectedCourse.quiz[currentQuestionIdx].correctAnswer;
    if (isCorrect) setQuizScore(prev => prev + 1);

    const nextIdx = currentQuestionIdx + 1;
    if (nextIdx < selectedCourse.quiz.length) {
      setCurrentQuestionIdx(nextIdx);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
      const finalScore = isCorrect ? quizScore + 1 : quizScore;
      if (finalScore === selectedCourse.quiz.length) {
        setCompletedCourses(prev => [...prev, selectedCourse.id]);
        toast.success("Course quiz passed successfully!");
      } else {
        toast.error("Quiz attempt failed. Try again.");
      }
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const resetCourseState = (course: CourseModule) => {
    setSelectedCourse(course);
    setIsPlaying(false);
    setQuizStarted(false);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Info Panel */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/20">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-[#68dba9] animate-pulse" />
            Organic Farming Academy
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Learn organic, sustainable, and pesticide-free cultivation directly from certified agronomists.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left column: Video Player & Quiz Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card rounded-3xl overflow-hidden border border-outline-variant/20">
            {/* Video Canvas Mock */}
            <div className="relative aspect-video w-full bg-[#0b0e17] flex items-center justify-center border-b border-outline-variant/15 group">
              {!isPlaying ? (
                <>
                  <img 
                    src={selectedCourse.videoUrl} 
                    alt={selectedCourse.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-[1.01] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#0b0e17]/30"></div>
                  <button 
                    className="relative z-10 h-16 w-16 bg-[#68dba9] hover:opacity-90 text-[#003825] rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                    onClick={() => setIsPlaying(true)}
                  >
                    <Play className="h-7 w-7 fill-[#003825] ml-1" />
                  </button>
                  <span className="absolute bottom-4 left-4 z-10 bg-[#0b0e17]/80 border border-outline-variant/20 text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 font-inter">
                    <Clock className="h-3.5 w-3.5 text-[#68dba9]" /> {selectedCourse.duration}
                  </span>
                </>
              ) : (
                <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-[#0b0e17]/95">
                  <Play className="h-10 w-10 text-[#68dba9] animate-ping mb-3" />
                  <h4 className="font-outfit font-bold text-base text-white">{selectedCourse.title}</h4>
                  <p className="text-[10px] text-on-surface-variant max-w-sm mt-1 font-inter">
                    [Simulated Video Playback] Permaculture organic systems course streaming...
                  </p>
                  
                  {/* Progress bar mock */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 font-inter text-[10px]">
                    <span className="text-on-surface-variant">01:45</span>
                    <div className="flex-1 h-1.5 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-[#68dba9] w-[15%]"></div>
                    </div>
                    <span className="text-on-surface-variant">12:00</span>
                    <button 
                      onClick={() => setIsPlaying(false)}
                      className="bg-surface-container hover:bg-surface-container-high text-white text-[9px] font-bold px-3 py-1 rounded-lg border border-outline-variant/20 transition-colors"
                    >
                      Pause
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 font-inter text-xs">
              <h2 className="font-outfit text-base font-bold text-white">{selectedCourse.title}</h2>
              <div className="flex flex-wrap gap-2 items-center text-[10px] text-on-surface-variant mt-2">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> Duration: {selectedCourse.duration} 
                </span>
                {completedCourses.includes(selectedCourse.id) && (
                  <span className="inline-flex items-center gap-1 bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 font-bold px-2 py-0.5 rounded">
                    <CheckCircle className="h-3 w-3" /> Completed & Certified
                  </span>
                )}
              </div>
              <p className="text-on-surface-variant mt-4 leading-relaxed">{selectedCourse.description}</p>
            </div>
          </div>

          {/* Interactive Quiz Module */}
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-6">
            {!quizStarted ? (
              <div className="text-center py-6 font-inter text-xs">
                <HelpCircle className="h-12 w-12 text-[#68dba9] mx-auto mb-3 animate-pulse" />
                <h3 className="font-outfit text-base font-bold text-white mb-1">Test Your Knowledge</h3>
                <p className="text-on-surface-variant text-xs max-w-sm mx-auto mb-4 leading-normal">
                  Pass the certification quiz (100% correct score required) to claim your Organic Farmer validation badge.
                </p>
                <button 
                  onClick={startQuiz}
                  className="px-5 py-2.5 bg-[#68dba9] hover:opacity-90 text-[#003825] font-outfit font-bold rounded-xl shadow-md text-xs"
                >
                  Start Course Quiz
                </button>
              </div>
            ) : (
              <div className="space-y-6 font-inter text-xs">
                <div className="flex justify-between items-center border-b border-outline-variant/15 pb-3">
                  <span className="font-bold text-on-surface-variant text-[10px] uppercase">
                    Question {currentQuestionIdx + 1} of {selectedCourse.quiz.length}
                  </span>
                  <span className="text-[10px] bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 px-2.5 py-0.5 rounded-full font-bold">
                    Current Score: {quizScore}
                  </span>
                </div>

                {!quizFinished ? (
                  <div className="space-y-4">
                    <h4 className="font-bold text-white text-sm">
                      {selectedCourse.quiz[currentQuestionIdx].question}
                    </h4>

                    <div className="space-y-2.5">
                      {selectedCourse.quiz[currentQuestionIdx].options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleAnswerSelect(idx)}
                          className={`w-full text-left text-xs p-4 rounded-xl border transition-all duration-300 ${
                            selectedAnswer === idx 
                              ? 'border-[#68dba9] bg-[#68dba9]/10 text-white font-bold scale-[1.01]' 
                              : 'border-outline-variant/20 hover:border-[#68dba9]/40 bg-surface-container-low/30 hover:bg-surface-container-low/60 text-on-surface-variant'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4">
                      <button 
                        disabled={selectedAnswer === null}
                        onClick={handleNextQuestion}
                        className="h-10 px-4 bg-[#68dba9] hover:opacity-90 text-[#003825] font-outfit font-bold rounded-xl flex items-center gap-1 text-xs disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        Next Question <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    {quizScore === selectedCourse.quiz.length ? (
                      <>
                        <Award className="h-14 w-14 text-amber-400 mx-auto animate-bounce" />
                        <h3 className="font-outfit text-lg font-bold text-white">Congratulations!</h3>
                        <p className="text-on-surface-variant text-xs max-w-sm mx-auto leading-normal">
                          You scored {quizScore}/{selectedCourse.quiz.length} (100%). You have successfully unlocked your certification!
                        </p>
                        <div className="pt-2">
                          <button 
                            onClick={() => toast.success("Certificate download initiated...")}
                            className="h-11 px-5 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-outfit font-bold rounded-xl flex items-center justify-center gap-2 mx-auto text-xs"
                          >
                            Claim Certificate <Award className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-14 w-14 text-red-400 mx-auto" />
                        <h3 className="font-outfit text-lg font-bold text-white">Quiz Attempt Failed</h3>
                        <p className="text-on-surface-variant text-xs max-w-sm mx-auto leading-normal">
                          You scored {quizScore}/{selectedCourse.quiz.length}. You need a 100% score to receive the completion badge. Keep learning!
                        </p>
                        <div className="pt-2">
                          <button 
                            onClick={startQuiz}
                            className="px-4 py-2 bg-surface-container border border-outline-variant/30 text-white rounded-xl text-xs font-bold"
                          >
                            Retry Quiz
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Course List Navigation Curriculum */}
        <div className="lg:col-span-4 glass-card rounded-3xl border border-outline-variant/20 overflow-hidden flex flex-col h-[520px]">
          <div className="p-5 border-b border-outline-variant/15 bg-surface-container-low/20 shrink-0">
            <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="h-4.5 w-4.5 text-[#68dba9]" />
              Syllabus Curriculum
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-inter text-xs">
            {MOCK_COURSES.map((course) => (
              <div
                key={course.id}
                onClick={() => resetCourseState(course)}
                className={`p-3.5 border rounded-xl cursor-pointer transition-all duration-300 flex gap-3 ${
                  selectedCourse.id === course.id
                    ? 'border-[#68dba9] bg-[#68dba9]/10 shadow-sm scale-[1.01]'
                    : 'border-outline-variant/10 hover:border-[#68dba9]/30 bg-surface-container-low/30 hover:bg-surface-container-low/60'
                }`}
              >
                {/* Course Thumbnail */}
                <div className="h-14 w-14 rounded-xl shrink-0 overflow-hidden relative border border-outline-variant/20 bg-slate-900">
                  <img src={course.videoUrl} alt={course.title} className="h-full w-full object-cover opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-4 w-4 fill-white text-white opacity-70" />
                  </div>
                </div>

                <div className="space-y-1 min-w-0">
                  <h4 className="font-bold text-white text-xs truncate leading-snug">{course.title}</h4>
                  <p className="text-[10px] text-on-surface-variant flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {course.duration}
                  </p>
                  {completedCourses.includes(course.id) && (
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-[#68dba9] bg-[#68dba9]/10 border border-[#68dba9]/20 px-1.5 py-0.5 rounded mt-1">
                      <CheckCircle className="h-2.5 w-2.5" /> Certified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganicAcademy;
