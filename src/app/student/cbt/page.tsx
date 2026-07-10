"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Laptop, Clock, BarChart3, ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

interface Exam {
  id: number;
  title: string;
  subject: string;
  questions: Question[];
  duration: string;
  ca: number;
  status: string;
}

const exams: Exam[] = [
  { id: 1, title: "Mathematics Quiz 1", subject: "Mathematics", duration: "30 min", ca: 20, status: "available",
    questions: [
      { text: "What is 2 + 2?", options: ["3", "4", "5", "6"], correctIndex: 1 },
      { text: "Solve: 3x = 12", options: ["x=3", "x=4", "x=5", "x=6"], correctIndex: 1 },
      { text: "What is the square root of 16?", options: ["2", "3", "4", "5"], correctIndex: 2 },
      { text: "What is 15% of 200?", options: ["20", "25", "30", "35"], correctIndex: 2 },
      { text: "Simplify: 2(x + 3)", options: ["2x+3", "2x+6", "x+6", "2x+5"], correctIndex: 1 },
    ]
  },
  { id: 2, title: "English Comprehension", subject: "English", duration: "45 min", ca: 20, status: "completed",
    questions: [
      { text: "Which is a noun?", options: ["Run", "Beautiful", "Dog", "Quickly"], correctIndex: 2 },
      { text: "Choose the correct: They ___ going.", options: ["is", "am", "are", "be"], correctIndex: 2 },
    ]
  },
];

export default function StudentCBT() {
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [viewResult, setViewResult] = useState<Exam | null>(null);

  const startExam = (exam: Exam) => {
    setActiveExam(exam);
    setCurrentQ(0);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const selectAnswer = (qi: number, oi: number) => {
    setAnswers({ ...answers, [qi]: oi });
  };

  const submitExam = () => {
    if (!activeExam) return;
    let correct = 0;
    activeExam.questions.forEach((q, i) => {
      if (answers[i] === q.correctIndex) correct++;
    });
    const totalQuestions = activeExam.questions.length;
    const examScore = Math.round((correct / totalQuestions) * 80);
    const total = activeExam.ca + examScore;
    setScore(total);
    setSubmitted(true);
  };

  const getGrade = (s: number) => {
    if (s >= 75) return { grade: "A", color: "success" as const };
    if (s >= 65) return { grade: "B", color: "info" as const };
    if (s >= 55) return { grade: "C", color: "warning" as const };
    if (s >= 45) return { grade: "D", color: "warning" as const };
    return { grade: "F", color: "danger" as const };
  };

  const completedExams = [
    { title: "English Comprehension", subject: "English", score: 75, grade: "B" },
    { title: "Chemistry Practice", subject: "Chemistry", score: 82, grade: "A" },
  ];

  if (activeExam) {
    const q = activeExam.questions[currentQ];
    const totalQ = activeExam.questions.length;
    const answered = Object.keys(answers).length;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {!submitted ? (
          <>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">{activeExam.title}</h1>
                <p className="text-sm text-gray-500">{activeExam.subject} | {totalQ} questions | CA: {activeExam.ca} marks</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">{answered}/{totalQ} answered</span>
                <Button size="sm" variant="outline" onClick={() => setActiveExam(null)}>Exit</Button>
              </div>
            </div>

            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${((currentQ + 1) / totalQ) * 100}%` }} />
            </div>

            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-2">Question {currentQ + 1} of {totalQ}</p>
                <p className="text-lg font-medium text-gray-900 mb-6">{q.text}</p>
                <div className="space-y-3">
                  {q.options.map((opt, oi) => (
                    <button key={oi} onClick={() => selectAnswer(currentQ, oi)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        answers[currentQ] === oi
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}>
                      <span className="font-medium">{String.fromCharCode(65 + oi)}.</span> {opt}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0}>
                <ArrowLeft className="h-4 w-4 mr-2" /> Previous
              </Button>
              <div className="flex space-x-2">
                {activeExam.questions.map((_, i) => (
                  <button key={i} onClick={() => setCurrentQ(i)}
                    className={`h-8 w-8 rounded-full text-xs font-medium transition-colors ${
                      i === currentQ ? "bg-blue-600 text-white" : answers[i] !== undefined ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                    }`}>{i + 1}</button>
                ))}
              </div>
              {currentQ < totalQ - 1 ? (
                <Button onClick={() => setCurrentQ(currentQ + 1)}>
                  Next <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={submitExam} className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="h-4 w-4 mr-2" /> Submit Exam
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="text-center space-y-6 py-12">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Exam Submitted!</h1>
            <div className="max-w-sm mx-auto">
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-gray-500 mb-1">Your Score</p>
                  <p className="text-5xl font-bold text-gray-900">{score}%</p>
                  <div className="mt-3">
                    <Badge variant={getGrade(score).color} size="lg">Grade: {getGrade(score).grade}</Badge>
                  </div>
                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <p>CA Score: {activeExam.ca}</p>
                    <p>Exam Score: {score - activeExam.ca}</p>
                    <p>Correct: {activeExam.questions.filter((q, i) => answers[i] === q.correctIndex).length}/{activeExam.questions.length}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <Button onClick={() => { setActiveExam(null); setSubmitted(false); }}>Back to Exams</Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">CBT Exams</h1>
        <p className="text-gray-500">Take computer-based tests and view results</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card><CardContent className="p-4 flex items-center space-x-4">
          <div className="bg-purple-100 p-3 rounded-lg"><Laptop className="h-6 w-6 text-purple-600" /></div>
          <div><p className="text-2xl font-bold text-gray-900">{exams.filter(e => e.status === "available").length}</p><p className="text-sm text-gray-500">Available Exams</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center space-x-4">
          <div className="bg-green-100 p-3 rounded-lg"><BarChart3 className="h-6 w-6 text-green-600" /></div>
          <div><p className="text-2xl font-bold text-gray-900">{completedExams.length > 0 ? Math.round(completedExams.reduce((a, e) => a + e.score, 0) / completedExams.length) : 0}%</p><p className="text-sm text-gray-500">Average Score</p></div>
        </CardContent></Card>
        <Card><CardContent className="p-4 flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-lg"><Clock className="h-6 w-6 text-blue-600" /></div>
          <div><p className="text-2xl font-bold text-gray-900">{completedExams.length}</p><p className="text-sm text-gray-500">Completed</p></div>
        </CardContent></Card>
      </div>

      <div className="space-y-3">
        {exams.map((exam) => (
          <Card key={exam.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{exam.title}</h3>
                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                  <span>{exam.subject}</span><span>{exam.questions.length} questions</span><span>{exam.duration}</span><span>CA: {exam.ca}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant={exam.status === "available" ? "success" : "info"}>{exam.status}</Badge>
                {exam.status === "available" && (
                  <Button size="sm" onClick={() => startExam(exam)}>Start Exam</Button>
                )}
                {exam.status === "completed" && (
                  <Button size="sm" variant="outline" onClick={() => setViewResult(exam)}>View Result</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="font-semibold text-gray-900">Past Results</h2>
        {completedExams.map((e, i) => (
          <Card key={i}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{e.title}</h3>
                <p className="text-sm text-gray-500">{e.subject}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-lg font-bold text-gray-900">{e.score}%</span>
                <Badge variant={e.grade === "A" ? "success" : "info"}>{e.grade}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal isOpen={!!viewResult} onClose={() => setViewResult(null)} title={viewResult?.title || ""} size="lg">
        {viewResult && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <p className="text-sm text-gray-500">Score</p>
              <p className="text-4xl font-bold text-gray-900">{viewResult.ca + 60}%</p>
              <Badge variant="success" size="lg" className="mt-2">Grade: B</Badge>
            </div>
            <div className="border-t pt-4 space-y-3">
              {viewResult.questions.map((q, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Q{i + 1}: {q.text}</p>
                  {q.options.map((opt, oi) => (
                    <p key={oi} className={`text-sm ml-4 ${oi === q.correctIndex ? "text-green-600 font-semibold" : "text-gray-500"}`}>
                      {String.fromCharCode(65 + oi)}. {opt} {oi === q.correctIndex && "✓"}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
