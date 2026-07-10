"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Plus, Laptop, Trash2, Eye, GripVertical } from "lucide-react";

interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

interface Exam {
  id: number;
  title: string;
  class: string;
  subject: string;
  duration: string;
  status: string;
  ca: number;
  questions: Question[];
}

const initialExams: Exam[] = [
  { id: 1, title: "Mathematics Quiz 1", class: "SSS 1", subject: "Mathematics", duration: "30 min", status: "published", ca: 20, questions: [
    { text: "What is 2 + 2?", options: ["3", "4", "5", "6"], correctIndex: 1 },
    { text: "Solve: 3x = 12", options: ["x=3", "x=4", "x=5", "x=6"], correctIndex: 1 },
  ]},
  { id: 2, title: "English Test", class: "JSS 2", subject: "English", duration: "45 min", status: "published", ca: 20, questions: [] },
  { id: 3, title: "Physics Mid-Term", class: "SSS 2", subject: "Physics", duration: "40 min", status: "draft", ca: 30, questions: [] },
];

export default function CBTAdminPage() {
  const [exams, setExams] = useState<Exam[]>(initialExams);
  const [showCreate, setShowCreate] = useState(false);
  const [showView, setShowView] = useState<Exam | null>(null);
  const [newExam, setNewExam] = useState({ title: "", class: "SSS 1", subject: "Mathematics", duration: "30", ca: 20 });
  const [questions, setQuestions] = useState<Question[]>([
    { text: "", options: ["", "", "", ""], correctIndex: 0 },
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { text: "", options: ["", "", "", ""], correctIndex: 0 }]);
  };

  const updateQuestion = (qi: number, field: string, value: any) => {
    const updated = [...questions];
    if (field === "text") updated[qi].text = value;
    else if (field === "correctIndex") updated[qi].correctIndex = value;
    setQuestions(updated);
  };

  const updateOption = (qi: number, oi: number, value: string) => {
    const updated = [...questions];
    updated[qi].options[oi] = value;
    setQuestions(updated);
  };

  const removeQuestion = (qi: number) => {
    if (questions.length > 1) setQuestions(questions.filter((_, i) => i !== qi));
  };

  const handleCreate = () => {
    if (!newExam.title || questions.every(q => !q.text)) return;
    const exam: Exam = {
      id: exams.length + 1,
      ...newExam,
      duration: newExam.duration + " min",
      status: "published",
      questions: questions.filter(q => q.text.trim()),
    };
    setExams([exam, ...exams]);
    setShowCreate(false);
    setNewExam({ title: "", class: "SSS 1", subject: "Mathematics", duration: "30", ca: 20 });
    setQuestions([{ text: "", options: ["", "", "", ""], correctIndex: 0 }]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CBT Management</h1>
          <p className="text-gray-500">Create and manage computer-based tests</p>
        </div>
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4 mr-2" /> Create Exam
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Exams", value: exams.length },
          { label: "Published", value: exams.filter(e => e.status === "published").length },
          { label: "Draft", value: exams.filter(e => e.status === "draft").length },
          { label: "Total Questions", value: exams.reduce((a, e) => a + e.questions.length, 0) },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
              </div>
              <div className="bg-purple-500 p-3 rounded-lg">
                <Laptop className="h-6 w-6 text-white" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold text-gray-900">All Examinations</h2></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exams.map((exam) => (
              <div key={exam.id} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-gray-900">{exam.title}</h3>
                    <Badge variant={exam.status === "published" ? "success" : "gray"}>{exam.status}</Badge>
                  </div>
                  <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                    <span>{exam.class}</span><span>{exam.subject}</span>
                    <span>{exam.questions.length} questions</span><span>{exam.duration}</span>
                    <span>CA: {exam.ca} marks</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" onClick={() => setShowView(exam)}>
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600" onClick={() => setExams(exams.filter(e => e.id !== exam.id))}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Exam" size="xl">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Exam Title *</label>
              <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newExam.title} onChange={e => setNewExam({ ...newExam, title: e.target.value })} placeholder="e.g. Mathematics Quiz 1" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CA Score *</label>
              <input type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newExam.ca} onChange={e => setNewExam({ ...newExam, ca: Number(e.target.value) })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newExam.class} onChange={e => setNewExam({ ...newExam, class: e.target.value })}>
                <option>SSS 1</option><option>SSS 2</option><option>SSS 3</option>
                <option>JSS 1</option><option>JSS 2</option><option>JSS 3</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newExam.subject} onChange={e => setNewExam({ ...newExam, subject: e.target.value })}>
                <option>Mathematics</option><option>English</option><option>Physics</option>
                <option>Chemistry</option><option>Biology</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
              <input type="number" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={newExam.duration} onChange={e => setNewExam({ ...newExam, duration: e.target.value })} />
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Questions ({questions.length})</h3>
              <Button size="sm" variant="outline" onClick={addQuestion}><Plus className="h-3 w-3 mr-1" /> Add Question</Button>
            </div>
            <div className="space-y-4">
              {questions.map((q, qi) => (
                <div key={qi} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-700">Question {qi + 1}</span>
                    {questions.length > 1 && (
                      <button onClick={() => removeQuestion(qi)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                  <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Enter question text..." value={q.text} onChange={e => updateQuestion(qi, "text", e.target.value)} />
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <div key={oi} className="flex items-center space-x-2">
                        <input type="radio" name={`correct-${qi}`} checked={q.correctIndex === oi} onChange={() => updateQuestion(qi, "correctIndex", oi)} className="text-green-600" />
                        <input className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm" placeholder={`Option ${oi + 1}`} value={opt} onChange={e => updateOption(qi, oi, e.target.value)} />
                        {q.correctIndex === oi && <Badge variant="success" size="sm">Correct</Badge>}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-2 border-t">
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Create Exam</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={!!showView} onClose={() => setShowView(null)} title={showView?.title || "Exam Details"} size="lg">
        {showView && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div><span className="text-gray-500">Class:</span> <span className="font-medium">{showView.class}</span></div>
              <div><span className="text-gray-500">Subject:</span> <span className="font-medium">{showView.subject}</span></div>
              <div><span className="text-gray-500">CA:</span> <span className="font-medium">{showView.ca} marks</span></div>
              <div><span className="text-gray-500">Duration:</span> <span className="font-medium">{showView.duration}</span></div>
              <div><span className="text-gray-500">Questions:</span> <span className="font-medium">{showView.questions.length}</span></div>
              <div><span className="text-gray-500">Status:</span> <Badge variant={showView.status === "published" ? "success" : "gray"}>{showView.status}</Badge></div>
            </div>
            <div className="border-t pt-4 space-y-3">
              <h3 className="font-semibold">Questions</h3>
              {showView.questions.map((q, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium mb-2">Q{i + 1}: {q.text}</p>
                  {q.options.map((opt, oi) => (
                    <p key={oi} className={`text-sm ml-4 ${oi === q.correctIndex ? "text-green-600 font-semibold" : "text-gray-600"}`}>
                      {String.fromCharCode(65 + oi)}. {opt} {oi === q.correctIndex && "✓"}
                    </p>
                  ))}
                </div>
              ))}
              {showView.questions.length === 0 && <p className="text-sm text-gray-500">No questions added yet.</p>}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
