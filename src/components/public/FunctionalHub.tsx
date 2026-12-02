"use client";

import React, { useEffect, useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Education for All — Functional Hub                                 */
/*  Student registration, lessons + quizzes (60% unlock), teacher      */
/*  dashboard, accessibility panel, inclusive support, supervisor.     */
/*  All data is stored in the visitor's browser (localStorage).        */
/* ------------------------------------------------------------------ */

type QuizQ = { q: string; options: string[]; answer: number };
type Lesson = {
  id: string;
  subject: string;
  title: string;
  level: string;
  body: string[];
  quiz: QuizQ[];
};
type Student = {
  id: string;
  name: string;
  classLevel: string;
  centre: string;
  guardianPhone: string;
  createdAt: string;
};
type LessonProgress = { best: number; attempts: number };
type ProgressMap = Record<string, Record<string, LessonProgress>>;

const LESSONS: Lesson[] = [
  {
    id: "bn-1",
    subject: "বাংলা",
    title: "পাঠ ১: স্বরবর্ণ ও ব্যঞ্জনবর্ণ",
    level: "প্রথম–দ্বিতীয় শ্রেণি",
    body: [
      "বাংলা বর্ণমালায় মোট ৫০টি বর্ণ আছে। এর মধ্যে স্বরবর্ণ ১১টি: অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ।",
      "বাকি ৩৯টি বর্ণকে বলা হয় ব্যঞ্জনবর্ণ: ক, খ, গ, ঘ, ঙ থেকে শুরু করে ক্ষ পর্যন্ত। স্বরবর্ণ অন্য বর্ণের সাহায্য ছাড়াই উচ্চারণ করা যায়, কিন্তু ব্যঞ্জনবর্ণ উচ্চারণে স্বরবর্ণের সাহায্য লাগে।",
      "মনে রাখো: 'ক' এর সঙ্গে 'অ' মিলে হয় 'ক' ধ্বনি। প্রতিদিন পাঁচটি করে বর্ণ লিখে অনুশীলন করলে বর্ণমালা সহজে মুখস্থ হয়ে যাবে।",
    ],
    quiz: [
      { q: "বাংলা বর্ণমালায় মোট কয়টি বর্ণ আছে?", options: ["৪০টি", "৫০টি", "৪৯টি", "৫২টি"], answer: 1 },
      { q: "স্বরবর্ণ কয়টি?", options: ["১০টি", "১২টি", "১১টি", "৯টি"], answer: 2 },
      { q: "কোনটি স্বরবর্ণ?", options: ["ক", "খ", "অ", "গ"], answer: 2 },
      { q: "ব্যঞ্জনবর্ণ কয়টি?", options: ["৩৯টি", "৩৫টি", "৪০টি", "৩৮টি"], answer: 0 },
    ],
  },
  {
    id: "bn-2",
    subject: "বাংলা",
    title: "পাঠ ২: ছোট গল্প — সত্যবাদী কাঠুরিয়া",
    level: "তৃতীয়–চতুর্থ শ্রেণি",
    body: [
      "একদা এক গরিব কাঠুরিয়া নদীর ধারে কাঠ কাটছিল। হঠাৎ তার কুড়ালটি নদীতে পড়ে গেল। সে কাঁদতে লাগল।",
      "তখন নদী থেকে এক দেবদূত উঠে এসে সোনার কুড়াল দেখিয়ে বলল, 'এটা কি তোমার?' কাঠুরিয়া বলল, 'না, আমারটি লোহার।' তারপর রুপার কুড়াল দেখালেও সে সত্য কথাই বলল। শেষে দেবদূত তার লোহার কুড়ালটি ফিরিয়ে দিল এবং সততার পুরস্কার হিসেবে সোনা ও রুপার কুড়াল দুটিও তাকে দিয়ে দিল।",
      "গল্পের শিক্ষা: সততা সবসময় পুরস্কার পায়। লোভ করলে সবকিছু হারাতে হয়।",
    ],
    quiz: [
      { q: "কাঠুরিয়ার কুড়াল কোথায় পড়ে গিয়েছিল?", options: ["কুয়ায়", "নদীতে", "পুকুরে", "খালে"], answer: 1 },
      { q: "দেবদূত প্রথমে কোন কুড়াল দেখিয়েছিল?", options: ["লোহার", "রুপার", "সোনার", "তামার"], answer: 2 },
      { q: "কাঠুরিয়া কেন সব কুড়াল পেল?", options: ["সে ধনী ছিল", "সে সত্যবাদী ছিল", "সে জোরে কাঁদছিল", "সে সাঁতার জানত"], answer: 1 },
      { q: "গল্পটির শিক্ষা কী?", options: ["লোভ ভালো", "সততা পুরস্কার পায়", "কাঁদলে সব পাওয়া যায়", "নদীতে যাওয়া উচিত নয়"], answer: 1 },
    ],
  },
  {
    id: "en-1",
    subject: "English",
    title: "Lesson 3: Alphabet and Greetings",
    level: "Class One–Two",
    body: [
      "The English alphabet has 26 letters: A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. Five of them are vowels: A, E, I, O, U.",
      "We greet people politely. In the morning we say 'Good morning'. In the afternoon we say 'Good afternoon'. At night, before going to bed, we say 'Good night'.",
      "Useful words: Hello (হ্যালো), Thank you (ধন্যবাদ), Please (অনুগ্রহ করে), Sorry (দুঃখিত). Practise saying one new English word every day.",
    ],
    quiz: [
      { q: "How many letters are there in the English alphabet?", options: ["24", "25", "26", "27"], answer: 2 },
      { q: "Which one is a vowel?", options: ["B", "E", "K", "T"], answer: 1 },
      { q: "In the morning, we say —", options: ["Good night", "Good morning", "Good bye", "Good evening"], answer: 1 },
      { q: "কাউকে ধন্যবাদ জানাতে আমরা বলি —", options: ["Sorry", "Please", "Thank you", "Hello"], answer: 2 },
    ],
  },
  {
    id: "en-2",
    subject: "English",
    title: "Lesson 4: Numbers and Colours",
    level: "Class Two–Three",
    body: [
      "Numbers in English: One (১), Two (২), Three (৩), Four (৪), Five (৫), Six (৬), Seven (৭), Eight (৮), Nine (৯), Ten (১০).",
      "Colours: Red (লাল), Green (সবুজ), Blue (নীল), Yellow (হলুদ), Black (কালো), White (সাদা). The flag of Bangladesh is green and red.",
      "Try to say: 'The sky is blue.' 'The grass is green.' 'I have five fingers on one hand.'",
    ],
    quiz: [
      { q: "'Seven' মানে কত?", options: ["৫", "৬", "৭", "৮"], answer: 2 },
      { q: "বাংলাদেশের পতাকার রঙ কোন দুটি?", options: ["নীল ও সাদা", "সবুজ ও লাল", "হলুদ ও কালো", "লাল ও নীল"], answer: 1 },
      { q: "'Yellow' মানে —", options: ["সবুজ", "নীল", "হলুদ", "সাদা"], answer: 2 },
    ],
  },
  {
    id: "math-1",
    subject: "গণিত",
    title: "পাঠ ৫: সংখ্যা ও যোগ",
    level: "প্রথম–দ্বিতীয় শ্রেণি",
    body: [
      "যোগ মানে দুই বা তার বেশি সংখ্যা একসঙ্গে মিলিয়ে মোট বের করা। যেমন: তোমার কাছে ৩টি আম আছে, মা আরও ২টি দিলেন। এখন মোট আম = ৩ + ২ = ৫টি।",
      "দুই অঙ্কের যোগে প্রথমে এককের ঘর যোগ করো, তারপর দশকের ঘর। যেমন: ২৪ + ৩৫ — একক: ৪ + ৫ = ৯, দশক: ২ + ৩ = ৫, উত্তর ৫৯।",
      "হাতে রাখা: ২৭ + ১৫ — একক: ৭ + ৫ = ১২, ২ লিখে ১ হাতে রাখো। দশক: ২ + ১ + হাতের ১ = ৪, উত্তর ৪২।",
    ],
    quiz: [
      { q: "৩ + ২ = কত?", options: ["৪", "৫", "৬", "৩"], answer: 1 },
      { q: "২৪ + ৩৫ = কত?", options: ["৫৯", "৫৮", "৬৯", "৪৯"], answer: 0 },
      { q: "২৭ + ১৫ = কত?", options: ["৩২", "৪২", "৪০", "৫২"], answer: 1 },
      { q: "একটি ঝুড়িতে ১২টি লিচু, আরও ৮টি রাখা হলো। মোট কত?", options: ["১৮টি", "২০টি", "২২টি", "১৬টি"], answer: 1 },
    ],
  },
  {
    id: "math-2",
    subject: "গণিত",
    title: "পাঠ ৬: বিয়োগ ও গুণের ধারণা",
    level: "তৃতীয়–চতুর্থ শ্রেণি",
    body: [
      "বিয়োগ মানে বড় সংখ্যা থেকে ছোট সংখ্যা বাদ দেওয়া। যেমন: ১০টি মার্বেল থেকে ৪টি বন্ধুকে দিলে থাকে ১০ − ৪ = ৬টি।",
      "গুণ হলো একই সংখ্যা বারবার যোগ করার সংক্ষিপ্ত রূপ। ৩টি দলে ৪ জন করে থাকলে মোট = ৪ + ৪ + ৪ = ৩ × ৪ = ১২ জন।",
      "নামতা মুখস্থ করো: ২ এর নামতা — ২, ৪, ৬, ৮, ১০, ১২, ১৪, ১৬, ১৮, ২০। ৫ এর নামতা — ৫, ১০, ১৫, ২০, ২৫, ৩০, ৩৫, ৪০, ৪৫, ৫০।",
    ],
    quiz: [
      { q: "১০ − ৪ = কত?", options: ["৫", "৬", "৭", "৪"], answer: 1 },
      { q: "৩ × ৪ = কত?", options: ["৭", "১০", "১২", "১৪"], answer: 2 },
      { q: "৫ × ৬ = কত?", options: ["২৫", "৩০", "৩৫", "১১"], answer: 1 },
    ],
  },
];

const LS_STUDENTS = "efa_students_v1";
const LS_PROGRESS = "efa_progress_v1";
const LS_CURRENT = "efa_current_student_v1";
const LS_SEQ = "efa_student_seq_v1";
const PASS_MARK = 60;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export default function FunctionalHub() {
  const [students, setStudents] = useState<Student[]>([]);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [currentId, setCurrentId] = useState<string>("");
  const [form, setForm] = useState({ name: "", classLevel: "তৃতীয় শ্রেণি", centre: "", guardianPhone: "" });
  const [regMsg, setRegMsg] = useState<string>("");
  const [openLesson, setOpenLesson] = useState<string>(LESSONS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ lessonId: string; pct: number; correct: number; total: number } | null>(null);
  const [largeText, setLargeText] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStudents(load<Student[]>(LS_STUDENTS, []));
    setProgress(load<ProgressMap>(LS_PROGRESS, {}));
    setCurrentId(load<string>(LS_CURRENT, ""));
    setHydrated(true);
  }, []);

  const currentStudent = useMemo(
    () => students.find((s) => s.id === currentId) || null,
    [students, currentId]
  );

  function isUnlocked(idx: number): boolean {
    if (idx === 0) return true;
    if (!currentStudent) return false;
    const prev = progress[currentStudent.id]?.[LESSONS[idx - 1].id];
    return !!prev && prev.best >= PASS_MARK;
  }

  function passedCount(studentId: string): number {
    const p = progress[studentId] || {};
    return LESSONS.filter((l) => (p[l.id]?.best ?? 0) >= PASS_MARK).length;
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const seq = load<number>(LS_SEQ, 1000) + 1;
    save(LS_SEQ, seq);
    const student: Student = {
      id: `EFA-${seq}`,
      name: form.name.trim(),
      classLevel: form.classLevel,
      centre: form.centre.trim(),
      guardianPhone: form.guardianPhone.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [...students, student];
    setStudents(next);
    save(LS_STUDENTS, next);
    setCurrentId(student.id);
    save(LS_CURRENT, student.id);
    setRegMsg(`নিবন্ধন সম্পন্ন হয়েছে। শিক্ষার্থীর আইডি: ${student.id} — এই আইডি দিয়ে পাঠ ও কুইজ চালিয়ে যান।`);
    setForm({ name: "", classLevel: "তৃতীয় শ্রেণি", centre: "", guardianPhone: "" });
  }

  function handleQuizSubmit(lesson: Lesson) {
    if (!currentStudent) return;
    let correct = 0;
    lesson.quiz.forEach((q, i) => {
      if (answers[`${lesson.id}-${i}`] === q.answer) correct += 1;
    });
    const pct = Math.round((correct / lesson.quiz.length) * 100);
    const prev = progress[currentStudent.id]?.[lesson.id];
    const entry: LessonProgress = {
      best: Math.max(prev?.best ?? 0, pct),
      attempts: (prev?.attempts ?? 0) + 1,
    };
    const next: ProgressMap = {
      ...progress,
      [currentStudent.id]: { ...(progress[currentStudent.id] || {}), [lesson.id]: entry },
    };
    setProgress(next);
    save(LS_PROGRESS, next);
    setResult({ lessonId: lesson.id, pct, correct, total: lesson.quiz.length });
  }

  function speak(text: string) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const bn = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("bn"));
      if (bn) u.voice = bn;
      u.lang = bn ? bn.lang : "bn-BD";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {
      /* speech not available */
    }
  }

  function toggleLarge(on: boolean) {
    setLargeText(on);
    document.documentElement.style.fontSize = on ? "125%" : "";
  }
  function toggleContrast(on: boolean) {
    setContrast(on);
    document.documentElement.classList.toggle("a11y-hc", on);
  }

  const inputCls =
    "w-full border border-[#E5E2DA] rounded-md px-3 py-2 text-base bg-white text-[#1F2937]";
  const labelCls = "block text-sm font-semibold text-[#0B2A5B] mb-1";

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* ---------- Accessibility panel ---------- */}
      <section id="accessibility" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="সহজলভ্যতা">
        <div className="minimal-box p-4 sm:p-5">
          <h2 className="text-lg font-bold text-[#0B2A5B]">সবার জন্য সহজ ব্যবহার (Accessibility)</h2>
          <p className="text-sm text-[#5B6472] mt-1">
            দৃষ্টিপ্রতিবন্ধী ও বিশেষ চাহিদাসম্পন্ন শিশুদের জন্য — বড় লেখা, বেশি কনট্রাস্ট ও পড়ে শোনার সুবিধা এখান থেকে চালু করুন।
          </p>
          <div className="flex flex-wrap gap-6 mt-3 text-base">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={largeText} onChange={(e) => toggleLarge(e.target.checked)} />
              বড় লেখা
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={contrast} onChange={(e) => toggleContrast(e.target.checked)} />
              বেশি কনট্রাস্ট
            </label>
            <button
              type="button"
              className="font-semibold text-[#1565D8] hover:underline cursor-pointer"
              onClick={() =>
                speak("সবার জন্য শিক্ষা। এই ওয়েবসাইটে বাংলা, ইংরেজি ও গণিতের পাঠ পড়া যায় এবং কুইজ দেওয়া যায়। দৃষ্টিপ্রতিবন্ধী শিশুদের জন্য প্রতিটি পাঠে পড়ে শোনার বোতাম আছে।")
              }
            >
              এই প্যানেলটি পড়ে শোনাও
            </button>
          </div>
        </div>
      </section>

      {/* ---------- Registration ---------- */}
      <section id="register" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2A5B]">শিক্ষার্থী নিবন্ধন</h2>
          <p className="text-base text-[#5B6472] mt-1">
            নিবন্ধন করলে একটি শিক্ষার্থী আইডি পাবেন। পাঠের অগ্রগতি ও কুইজের ফল এই ব্রাউজারেই সংরক্ষিত থাকে।
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className={labelCls} htmlFor="efa-name">শিক্ষার্থীর নাম *</label>
              <input id="efa-name" className={inputCls} required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="যেমন: মোঃ রফিকুল ইসলাম" />
            </div>
            <div>
              <label className={labelCls} htmlFor="efa-class">শ্রেণি</label>
              <select id="efa-class" className={inputCls} value={form.classLevel}
                onChange={(e) => setForm({ ...form, classLevel: e.target.value })}>
                {["প্রথম শ্রেণি", "দ্বিতীয় শ্রেণি", "তৃতীয় শ্রেণি", "চতুর্থ শ্রেণি", "পঞ্চম শ্রেণি"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="efa-centre">লার্নিং সেন্টার / এলাকা</label>
              <input id="efa-centre" className={inputCls} value={form.centre}
                onChange={(e) => setForm({ ...form, centre: e.target.value })} placeholder="যেমন: কুড়িগ্রাম চর সেন্টার" />
            </div>
            <div>
              <label className={labelCls} htmlFor="efa-phone">অভিভাবকের মোবাইল নম্বর</label>
              <input id="efa-phone" className={inputCls} value={form.guardianPhone}
                onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })} placeholder="01XXXXXXXXX" />
            </div>
            <button type="submit" className="btn-navy">নিবন্ধন করুন</button>
            {regMsg && <p className="text-base font-semibold text-[#1E8E4F]">{regMsg}</p>}
          </form>
          <div>
            <label className={labelCls} htmlFor="efa-current">বর্তমান শিক্ষার্থী নির্বাচন করুন</label>
            <select
              id="efa-current"
              className={inputCls}
              value={currentId}
              onChange={(e) => { setCurrentId(e.target.value); save(LS_CURRENT, e.target.value); setResult(null); }}
            >
              <option value="">— নির্বাচন করুন —</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.id}) — {s.classLevel}</option>
              ))}
            </select>
            {hydrated && students.length === 0 && (
              <p className="text-sm text-[#5B6472] mt-3">এখনো কেউ নিবন্ধন করেনি। প্রথমে বাম পাশের ফর্মে নিবন্ধন করুন।</p>
            )}
            {currentStudent && (
              <div className="minimal-box p-4 mt-4">
                <p className="font-bold text-[#0B2A5B]">{currentStudent.name} — {currentStudent.id}</p>
                <p className="text-sm text-[#5B6472] mt-1">
                  শ্রেণি: {currentStudent.classLevel}
                  {currentStudent.centre ? ` • সেন্টার: ${currentStudent.centre}` : ""}
                </p>
                <p className="text-base mt-2">
                  সম্পন্ন পাঠ: <strong>{passedCount(currentStudent.id)} / {LESSONS.length}</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Lessons & Quiz ---------- */}
      <section id="lessons" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2A5B]">পাঠ ও কুইজ</h2>
          <p className="text-base text-[#5B6472] mt-1">
            পাঠ পড়ে কুইজ দিন। কুইজে ৬০% বা তার বেশি পেলে পরের পাঠ খুলবে। {!currentStudent && "কুইজ দিতে আগে নিবন্ধন করে শিক্ষার্থী নির্বাচন করুন — প্রথম পাঠটি সবার জন্য খোলা।"}
          </p>
        </div>
        {/* Real photographs: Bangladeshi classroom and children learning on a tablet (SVG-wrapped photos) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/photo-classroom.svg"
              alt="হাসিমুখে শ্রেণিকক্ষে বাংলাদেশি শিক্ষার্থীরা"
              className="w-full h-auto rounded-lg border border-[#E5E2DA]"
              width={1100}
              height={572}
            />
            <figcaption className="text-sm text-[#5B6472] mt-2">আমাদের শ্রেণিকক্ষের শিক্ষার্থীরা</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/photo-tablet.svg"
              alt="ট্যাবলেটে পাঠ শিখছে দুই বাংলাদেশি শিশু — ইন্টারনেট ছাড়াই অফলাইন পাঠ"
              className="w-full h-auto rounded-lg border border-[#E5E2DA]"
              width={570}
              height={380}
            />
            <figcaption className="text-sm text-[#5B6472] mt-2">ট্যাবলেটে অফলাইন পাঠ — ইন্টারনেট ছাড়াই শেখা</figcaption>
          </figure>
        </div>
        <div className="space-y-4">
          {LESSONS.map((lesson, idx) => {
            const unlocked = isUnlocked(idx);
            const isOpen = openLesson === lesson.id;
            const best = currentStudent ? progress[currentStudent.id]?.[lesson.id]?.best : undefined;
            return (
              <div key={lesson.id} className="minimal-box">
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setOpenLesson(isOpen ? "" : lesson.id)}
                  className="w-full text-left px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span className="font-bold text-base sm:text-lg text-[#0B2A5B]">
                    {lesson.subject} — {lesson.title}
                  </span>
                  <span className="text-sm text-[#5B6472]">
                    {lesson.level}
                    {typeof best === "number" ? ` • সেরা ফল: ${best}%` : ""}
                    {!unlocked ? " • তালাবদ্ধ (আগের পাঠে ৬০%+ লাগবে)" : isOpen ? " • বন্ধ করুন" : " • খুলুন"}
                  </span>
                </button>
                {unlocked && isOpen && (
                  <div className="px-4 sm:px-5 pb-5 border-t border-[#E5E2DA]">
                    {lesson.body.map((para, i) => (
                      <p key={i} className="text-base text-[#1F2937] leading-relaxed mt-3">{para}</p>
                    ))}
                    <button
                      type="button"
                      className="mt-3 font-semibold text-[#1565D8] hover:underline cursor-pointer"
                      onClick={() => speak(`${lesson.title}। ${lesson.body.join(" ")}`)}
                    >
                      পাঠটি পড়ে শোনাও (দৃষ্টিপ্রতিবন্ধীদের জন্য)
                    </button>
                    <h3 className="text-lg font-bold text-[#0B2A5B] mt-6">কুইজ</h3>
                    {lesson.quiz.map((q, qi) => (
                      <fieldset key={qi} className="mt-4">
                        <legend className="font-semibold text-base text-[#1F2937]">{qi + 1}. {q.q}</legend>
                        <div className="mt-2 space-y-1">
                          {q.options.map((opt, oi) => (
                            <label key={oi} className="flex items-center gap-2 text-base cursor-pointer">
                              <input
                                type="radio"
                                name={`${lesson.id}-q${qi}`}
                                checked={answers[`${lesson.id}-${qi}`] === oi}
                                onChange={() => setAnswers({ ...answers, [`${lesson.id}-${qi}`]: oi })}
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    ))}
                    {currentStudent ? (
                      <button type="button" className="btn-navy mt-5" onClick={() => handleQuizSubmit(lesson)}>
                        কুইজ জমা দিন
                      </button>
                    ) : (
                      <p className="text-base font-semibold text-[#B45309] mt-5">
                        কুইজ জমা দিতে আগে উপরে নিবন্ধন করে শিক্ষার্থী নির্বাচন করুন।
                      </p>
                    )}
                    {result && result.lessonId === lesson.id && (
                      <p className="text-base font-bold mt-4" style={{ color: result.pct >= PASS_MARK ? "#1E8E4F" : "#B91C1C" }}>
                        ফলাফল: {result.correct}/{result.total} সঠিক — {result.pct}%।
                        {result.pct >= PASS_MARK
                          ? " অভিনন্দন! পরের পাঠ খুলে গেছে।"
                          : " ৬০% পেতে আবার পাঠটি পড়ে চেষ্টা করুন।"}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- Teacher dashboard ---------- */}
      <section id="teacher-dashboard" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2A5B]">শিক্ষক ড্যাশবোর্ড</h2>
          <p className="text-base text-[#5B6472] mt-1">
            এই ব্রাউজারে নিবন্ধিত শিক্ষার্থীদের অগ্রগতি। যারা এখনো কুইজ দেয়নি বা পিছিয়ে আছে, তাদের পাশে সতর্কতা দেখা যাবে।
          </p>
        </div>
        {hydrated && students.length === 0 ? (
          <p className="text-base text-[#5B6472]">এখনো কোনো শিক্ষার্থী নিবন্ধিত হয়নি।</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-[#E5E2DA] text-base">
              <thead>
                <tr className="bg-[#FAF9F6]">
                  <th className="px-3 py-2 border-b border-[#E5E2DA]">শিক্ষার্থী</th>
                  <th className="px-3 py-2 border-b border-[#E5E2DA]">শ্রেণি / সেন্টার</th>
                  <th className="px-3 py-2 border-b border-[#E5E2DA]">সম্পন্ন পাঠ</th>
                  <th className="px-3 py-2 border-b border-[#E5E2DA]">কুইজ প্রচেষ্টা</th>
                  <th className="px-3 py-2 border-b border-[#E5E2DA]">অবস্থা</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const p = progress[s.id] || {};
                  const attempts = Object.values(p).reduce((a, x) => a + x.attempts, 0);
                  const passed = passedCount(s.id);
                  const behind = attempts === 0 || passed === 0;
                  return (
                    <tr key={s.id} className="border-b border-[#E5E2DA]">
                      <td className="px-3 py-2 font-semibold text-[#0B2A5B]">{s.name}<br /><span className="text-sm text-[#5B6472]">{s.id}</span></td>
                      <td className="px-3 py-2">{s.classLevel}{s.centre ? <><br /><span className="text-sm text-[#5B6472]">{s.centre}</span></> : null}</td>
                      <td className="px-3 py-2">{passed} / {LESSONS.length}</td>
                      <td className="px-3 py-2">{attempts}</td>
                      <td className="px-3 py-2">
                        {behind ? (
                          <span className="font-bold text-[#B91C1C]">পিছিয়ে আছে — {attempts === 0 ? "এখনো কোনো কুইজ দেয়নি" : "এখনো কোনো পাঠ পাস করেনি"}</span>
                        ) : (
                          <span className="font-semibold text-[#1E8E4F]">ঠিক পথে আছে</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ---------- Inclusive support ---------- */}
      <section id="inclusive-support" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2A5B]">বিশেষ চাহিদাসম্পন্ন শিশুদের জন্য আমাদের অঙ্গীকার</h2>
          <p className="text-base text-[#5B6472] mt-1">
            কোনো শিশুই পিছিয়ে থাকবে না — প্রতিটি শিশু শিখবে তার নিজের সক্ষমতা অনুযায়ী।
          </p>
        </div>
        <div className="border-t border-[#E5E2DA] divide-y divide-[#E5E2DA]">
          {[
            ["দৃষ্টিপ্রতিবন্ধী শিশু", "প্রতিটি পাঠে অডিও ও 'পড়ে শোনাও' সুবিধা, স্ক্রিন-রিডার বান্ধব পৃষ্ঠা এবং বড় লেখার অপশন।"],
            ["শ্রবণ ও বাক্‌প্রতিবন্ধী শিশু", "পাঠের ভিডিওতে ইশারা ভাষা ও বাংলা ক্যাপশন যুক্ত করার ব্যবস্থা, যাতে দেখে পড়েই শেখা যায়।"],
            ["শারীরিক প্রতিবন্ধী শিশু", "বড় লেখা, সহজ নেভিগেশন ও ভয়েস নিয়ন্ত্রণের সুবিধা — কম নড়াচড়ায় পুরো পাঠ শেষ করা যায়।"],
            ["প্রতিটি শিশুর জন্য", "সক্ষমতা অনুযায়ী আলাদা শেখার পথ — লক্ষ্য একটি দক্ষ, আত্মনির্ভরশীল প্রজন্ম গড়ে তোলা।"],
          ].map(([title, desc]) => (
            <div key={title} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-base sm:text-lg font-bold text-[#0B2A5B] sm:w-1/3">{title}</span>
              <span className="text-sm sm:text-base text-[#5B6472] sm:w-2/3">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Supervisor ---------- */}
      <section id="supervisor" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="minimal-box p-5 sm:p-6 flex flex-col sm:flex-row gap-6">
          {/* Supervisor portrait (SVG-wrapped photograph) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/supervisor.svg"
            alt="Prof. Dr. S. M. Jahangir Alam — Project Supervisor"
            className="w-40 sm:w-48 h-auto rounded-lg border border-[#E5E2DA] self-start"
            width={472}
            height={591}
          />
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#1E8E4F]">প্রকল্প নং: ZRF-26-25400D • বাউস্ট, সৈয়দপুর</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2A5B] mt-2">Project Supervisor: Prof. Dr. S. M. Jahangir Alam</h2>
            <p className="text-base text-[#5B6472] mt-2">
              Professor, Department of Computer Science and Engineering (CSE), Bangladesh Army University of Science and Technology (BAUST), Saidpur.
            </p>
            <p className="text-base text-[#1F2937] mt-3">
              <strong>Research Members:</strong> A K Z Rasel Rahman • Md. Rayhan Haidar • Arpa Jabeen
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
