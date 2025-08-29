// src/components/home/PopularStates.jsx
import React from "react";

const PopularStates = () => {
  const states = [
    { name: "Rajasthan", image: "/images/states/rajasthan.jpg" },
    { name: "Punjab", image: "/images/states/punjab.jpg" },
    { name: "Kerala", image: "/images/states/kerala.jpg" },
  ];

  return (
    <section className="py-12 bg-[--bg-tertiary]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6 text-[--text-primary]">
          Most Loved States
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {states.map((state, index) => (
            <div key={index} className="rounded overflow-hidden shadow-md">
              <img
                src={state.image}
                alt={state.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-white">
                <h3 className="text-xl font-medium text-[--text-primary]">
                  {state.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularStates;
