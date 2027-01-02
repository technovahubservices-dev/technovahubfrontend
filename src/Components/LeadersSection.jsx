
import React from "react";
import { motion } from "framer-motion";

import vidhyavathiImage from "../assets/vidhyavathi-new.webp";
import arunkumarImage from "../assets/leaders/arunkumar-profile.png";

const leaders = [
  {
    id: 1,
    img: vidhyavathiImage,
    name: "Vidhyavathi Ramachandran",
    role1: "Founder / Managing Director, TechnovaHub",
    role2: "Automation Consultant, Tata Consultancy Services",
    desc: "At Technova Hub, our vision is to empower young minds to go beyond learning AI to actively apply it in studies, projects, careers and even building startups. Through hands on activities, real world applications and collaborative learning, we aim to help you experience AI not just as technology but as a powerful tool to innovate, inspire and create meaningful impact in society.",
  },
  {
    id: 2,
    img: arunkumarImage,
    name: "Arunkumar Appadoure",
    role1: "Director, TechnovaHub",
    role2: "Managing Director, Aroun Systems & Safety Equipments",
    desc: "Technovahub is the latest venture of Aroun Systems and Safety Equipments. Building on our strong legacy in safety and industrial solutions, we are now stepping into the future with a mission to empower young minds and professionals with the knowledge and skills needed to thrive in the age of Artificial Intelligence and emerging technologies. Together we can shape a future where technology drives innovation, progress and endless possibilities.",
  },
];

const LeadersSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3f8ff] to-white py-14 md:py-24">

      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-200/30 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 h-[400px] w-[400px] rounded-full bg-sky-200/30 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center md:mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
              Our Leadership
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#102342] sm:text-4xl md:text-5xl">
            Guided by{" "}
            <span className="text-blue-600">
              experienced leaders
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-blue-700 to-sky-400" />
        </motion.div>

        {/* Leadership cards */}
        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 md:gap-10">

          {leaders.map((leader, index) => (
            <motion.article
              key={leader.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-[0_12px_40px_rgba(30,64,175,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_55px_rgba(37,99,235,0.15)]"
            >

              {/* Photograph area */}
              <div className="relative m-3 overflow-hidden rounded-[21px] bg-gradient-to-br from-[#eaf3ff] via-[#f7faff] to-[#dceaff] sm:m-4">

                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-white/40"
                />

                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border-[35px] border-blue-200/30"
                />

                <div className="relative flex h-[340px] items-end justify-center sm:h-[400px] lg:h-[440px]">
                  <img
                    src={leader.img}
                    alt={leader.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </div>

              </div>

              {/* Leader information */}
              <div className="flex flex-1 flex-col px-6 pb-7 pt-3 sm:px-8 sm:pb-9">

                {/* Accent line */}
                <div className="mb-5 h-1 w-12 rounded-full bg-gradient-to-r from-blue-700 to-sky-400" />

                {/* Name */}
                <h3 className="mb-3 text-2xl font-bold leading-tight tracking-tight text-[#102342] lg:text-[29px]">
                  {leader.name}
                </h3>

                {/* Designations */}
                <div className="space-y-2">
                  <p className="text-base font-semibold leading-relaxed text-blue-700 lg:text-[17px]">
                    {leader.role1}
                  </p>

                  <p className="text-sm font-medium leading-relaxed text-slate-500">
                    {leader.role2}
                  </p>
                </div>

                {/* Divider */}
                <div className="my-6 h-px w-full bg-gradient-to-r from-blue-200 via-blue-100 to-transparent" />

                {/* Existing biography */}
                <p className="text-[15px] leading-[1.85] text-slate-600 lg:text-base">
                  {leader.desc}
                </p>

              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default LeadersSection;
