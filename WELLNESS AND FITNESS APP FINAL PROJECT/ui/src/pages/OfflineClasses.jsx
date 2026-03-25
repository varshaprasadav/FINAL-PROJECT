
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const OfflineClasses = () => {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/offline-plans")
      .then((res) => res.json())
      .then((data) => setPlans(data));
  }, []);

  return (
    <div className="bg-gray-600 min-h-screen p-6  ">

      <div className="text-right">
        <Link
          to="/"
          className="text-blue-500   text-xl font-bold "
        >
          Home
        </Link>
      </div>

      <h1 className="text-3xl text-center text-white font-bold">
        OFFLINE PROGRAMS
      </h1>

      <div className="flex gap-15  mt-15 ">
        {plans.length === 0 && <p>No plans available</p>}

        {plans.map((plan) => (
          <div key={plan._id} className="bg-black text-white p-6  rounded w-80">

            <h2 className="text-5xl text-center font-bold mt-4">₹ {plan.price}</h2>

            <p className="mt-10 text-center text-xl">{plan.duration}</p>

            {plan.packageName && <h3 className="font-semibold text-center text-orange-500 mt-8">{plan.packageName}</h3>}

            {plan.note && <p className="italic text-center text-sm mt-4">{plan.note}</p>}

            {plan.features?.map((f, i) => (
              <p key={i} className="mt-8 text-center">{f}</p>
            ))}

            <Link
              to="/book-class"
              state={{ plan: plan.duration, price: plan.price }}
              className="bg-orange-500 px-4 py-2 block mt-8 mb-8 text-center"
            >
              Book Now
            </Link>

          </div>
        ))}
      </div>
    </div>
  );
};

export default OfflineClasses;