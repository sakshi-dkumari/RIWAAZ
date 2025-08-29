import React from 'react';
import { Link } from 'react-router-dom';
import states from "../../data/states";  // ✅ bas ek hi import

const StateBoxes = () => {
  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Explore States 🧵</h2>
        <p className="mb-8 text-gray-600">
          Traditional attire from all corners of India — click on your state to discover local fashion!
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {states.map((state, index) => (
            <Link
              to={`/states/${state.slug}`}
              key={state.slug || index}
              className="bg-white rounded-lg p-4 shadow hover:shadow-md transition flex flex-col items-center"
            >
              <img
                src={state.image}
                alt={state.name}
                className="w-16 h-16 object-cover rounded-full mb-2"
              />
              <span className="text-sm font-medium text-gray-700">{state.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StateBoxes;
