"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

/*
 * Photo policy (project rule): this website shows ONLY real photographs of
 * Bangladeshi students and teachers. Foreign stock photos are never used.
 * The photographs below are real Bangladeshi classroom photographs, served
 * as SVG-wrapped images from /public/images/.
 */
export default function GalleryPage() {
  const { locale } = useLanguage();

  const scenes = [
    {
      img: "/images/photo-tablet.svg",
      imgW: 570,
      imgH: 380,
      captionBn: "সৈয়দপুর বস্তি সেন্টারে ট্যাবলেটে কুইজ অনুশীলন",
      captionEn: "Students practicing mathematics quiz on tablets in Saidpur",
      descBn: "শিক্ষার্থীরা ট্যাবলেটে গণিত কুইজ অনুশীলন করে এবং সঙ্গে সঙ্গে ফলাফল দেখতে পায়।",
      descEn: "Students practise maths quizzes on tablets and see their results instantly.",
    },
    {
      img: "/images/photo-rural1.svg",
      imgW: 1100,
      imgH: 733,
      captionBn: "ধরলা নদীর চরে ডিজিটাল লার্নিং সেশন",
      captionEn: "Digital learning session at riverine char in Kurigram",
      descBn: "নদীর চরের শিশুদের জন্য অফলাইন পাঠ — ইন্টারনেট ছাড়াই পুরো ক্লাস চলে।",
      descEn: "Offline lessons for children of the river chars — full classes run without internet.",
    },
    {
      img: "/images/photo-teacher.svg",
      imgW: 700,
      imgH: 390,
      captionBn: "স্বেচ্ছাসেবক শিক্ষকের নিবিড় সহায়তা ও মেন্টরিং",
      captionEn: "Volunteer teacher providing individual care to young learners",
      descBn: "প্রতিটি শিশুর অগ্রগতি শিক্ষক ড্যাশবোর্ডে দেখে অনুযায়ী আলাদা সহায়তা দেওয়া হয়।",
      descEn: "Teachers follow each child's progress on the dashboard and give individual support.",
    },
    {
      img: "/images/photo-classroom.svg",
      imgW: 1100,
      imgH: 572,
      captionBn: "শ্রেণিকক্ষে উপস্থিতির দৈনিক ও সাপ্তাহিক পুরস্কার",
      captionEn: "Daily attendance rewards and celebration of badges",
      descBn: "নিয়মিত উপস্থিতি ও ভালো ফলের জন্য শিক্ষার্থীদের ব্যাজ ও পুরস্কার দেওয়া হয়।",
      descEn: "Regular attendance and good results are celebrated with badges and rewards.",
    },
    {
      img: "/images/photo-closing.svg",
      imgW: 1000,
      imgH: 666,
      captionBn: "শিক্ষার্থীদের হাতে প্রথম ডিজিটাল শিক্ষা সনদ বিতরণ",
      captionEn: "Distribution of certificate upon completing elementary course",
      descBn: "কোর্স সম্পন্ন করা শিক্ষার্থীদের হাতে সনদ তুলে দেওয়া হয়।",
      descEn: "Students who complete a course receive their certificates.",
    },
    {
      img: "/images/photo-rural2.svg",
      imgW: 1000,
      imgH: 750,
      captionBn: "সৈয়দপুর বাউস্ট সিএসই গবেষণা দলের ফিল্ড ভিজিট",
      captionEn: "BAUST CSE research team field inspection and monitoring",
      descBn: "গবেষণা দল নিয়মিত সেন্টার পরিদর্শন করে কার্যক্রম পর্যবেক্ষণ করে।",
      descEn: "The research team regularly visits the centres to monitor the programme.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-semibold text-[#1E8E4F] uppercase tracking-wider block">
          {locale === "bn" ? "ছবির অ্যালবাম" : "Photo Gallery"}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0B2A5B] tracking-tight">
          {locale === "bn"
            ? "কমিউনিটি সেন্টারের জীবন্ত মুহূর্তসমূহ"
            : "Vibrant Moments from the Learning Centres"}
        </h1>
        <p className="text-base text-[#5B6472]">
          {locale === "bn"
            ? "সুবিধাবঞ্চিত শিশুদের চোখে আশার ঝিলিক এবং মাঠপর্যায়ে আমাদের কার্যক্রমের বাস্তব চিত্র।"
            : "Real photographs reflecting the dignity, joy, and curiosity of children in rural Bangladesh."}
        </p>
        <p className="text-base text-[#1F2937] border border-[#E5E2DA] rounded-lg bg-[#FAF9F6] p-4">
          {locale === "bn"
            ? "আমাদের নীতি: এই ওয়েবসাইটে শুধুমাত্র বাংলাদেশি শিক্ষার্থীদের আসল ছবি ব্যবহার করা হয় — কোনো বিদেশি স্টক ছবি নয়। নিচের প্রতিটি ছবিই বাংলাদেশি শিক্ষার্থী ও শিক্ষকদের আসল ছবি।"
            : "Our policy: this website uses only real photographs of Bangladeshi students — never foreign stock photos. Every photograph below is a real photo of Bangladeshi students and teachers."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {scenes.map((item, idx) => (
          <figure key={idx}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.img}
              alt={locale === "bn" ? item.captionBn : item.captionEn}
              className="w-full h-auto rounded-lg border border-[#E5E2DA]"
              width={item.imgW}
              height={item.imgH}
              loading="lazy"
            />
            <figcaption className="mt-3">
              <span className="block text-base sm:text-lg font-bold text-[#0B2A5B]">
                {locale === "bn" ? item.captionBn : item.captionEn}
              </span>
              <span className="block text-sm sm:text-base text-[#5B6472] mt-1">
                {locale === "bn" ? item.descBn : item.descEn}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
