
import React from "react";
import {
  BriefcaseBusiness,
  Settings,
  Trophy,
  Users,
  GraduationCap,
} from "lucide-react";

const stats = [
  {
    number: "25+",
    label: "Projects Delivered",
    icon: BriefcaseBusiness,
  },
  {
    number: "60+",
    label: "Automation Subscribers",
    icon: Settings,
  },
  {
    number: "10+",
    label: "Awards Won",
    icon: Trophy,
  },
  {
    number: "1500+",
    label: "Entrepreneurs Trained",
    icon: Users,
  },
  {
    number: "5000+",
    label: "Students Trained",
    icon: GraduationCap,
  },
];

export default function StatsCounter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12 md:py-16">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* Section Heading */}

        <div className="mb-8 text-center md:mb-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">

            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-blue-700">
              OUR ACHIEVEMENTS
            </span>

          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">

            Our Impact in{" "}

            <span className="bg-gradient-to-r from-blue-700 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Numbers
            </span>

          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
            Together we are creating a stronger, smarter
            and more united community.
          </p>

          <div className="mx-auto mt-4 h-[3px] w-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />

        </div>

        {/* Achievement Cards */}

        <div className="flex flex-wrap justify-center gap-3 md:gap-5">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group flex w-[calc(50%-6px)] flex-col items-center justify-center rounded-2xl border border-blue-100 bg-white px-3 py-6 text-center shadow-sm transition-shadow duration-300 hover:border-blue-300 hover:shadow-md sm:w-[calc(33.333%-14px)] lg:flex-1 lg:px-4 lg:py-8"
              >

                {/* Icon */}

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 md:h-14 md:w-14">

                  <Icon
                    size={27}
                    strokeWidth={1.8}
                    className="text-blue-600"
                    aria-hidden="true"
                  />

                </div>

                {/* Number */}

                <div className="mb-2 text-3xl font-extrabold tracking-tight text-blue-700 md:text-4xl lg:text-5xl">
                  {item.number}
                </div>

                {/* Label */}

                <p className="max-w-[160px] text-xs font-medium leading-relaxed text-slate-700 sm:text-sm md:text-base">
                  {item.label}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
