// src/components/home/Testimonials.jsx
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Aarti Sharma",
      location: "Jaipur, Rajasthan",
      message:
        "Riwaaz ke traditional wear se meri shaadi ki shopping perfect ho gayi. Pure desi vibes!",
    },
    {
      name: "Rohit Verma",
      location: "Lucknow, UP",
      message:
        "Amazing kurta collection for men. Quality bhi badiya aur delivery bhi fast!",
    },
    {
      name: "Simran Kaur",
      location: "Amritsar, Punjab",
      message:
        "I ordered a phulkari dupatta from Riwaaz and it's just beautiful. Thank you Riwaaz!",
    },
  ];

  return (
    <section className="py-12 bg-[--bg-secondary]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-8 text-[--text-primary]">
          What Our Customers Say
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-[--radius-lg] shadow-[--shadow-md] text-left"
            >
              <p className="text-[--text-secondary] mb-4">"{t.message}"</p>
              <p className="font-semibold text-[--text-primary]">{t.name}</p>
              <p className="text-sm text-[--text-muted]">{t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
