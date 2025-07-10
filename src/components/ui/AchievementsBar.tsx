
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const stats = [
  { label: "Companies Supported", value: "10+" },
  { label: "Projects Finalized", value: "300+" },
  { label: "Happy Customers", value: "99%" },
  { label: "Recognized Awards", value: "10+" },
];

export default function AchievementsBar() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false }); // once: false = animate every time
  }, []);

  return (
    <section className="bg-white-40 text-white py-16 px-6 rounded-xl">
      <h2 className="text-3xl font-bold text-center mb-4">
        Our Achievements in Numbers
      </h2>
      <p className="text-center text-cyan-800 mb-10">
        We turn your vision into an unforgettable celebration.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((item, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 150}>
            <p className="text-lg font-medium">{item.label}</p>
            <p className="text-4xl font-bold mt-2">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
