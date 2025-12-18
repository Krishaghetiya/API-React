import React, { useState } from "react";
import axios from "axios";

const Recipe = () => {
  const [meal, setMeal] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const searchMeal = () => {
    if (!search) {
      alert("Enter the meal name!");
      return;
    }

    setLoading(true);
    setSearched(true);

    axios
      .get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then((res) => {
        setMeal(res.data?.meals ? res.data.meals[0] : null);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-100 via-rose-50 to-amber-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-5xl">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-orange-500 text-center mb-8 sm:mb-12 drop-shadow-sm">
          🍴 Recipe Explorer
        </h2>

        {/* Search Box */}
        <div className="flex flex-col sm:flex-row items-stretch gap-4 bg-white/70 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-lg mb-8">
          <input
            type="text"
            placeholder="Search delicious meals..."
            className="flex-1 px-5 py-3 text-base sm:text-lg text-gray-700 placeholder-gray-400 bg-transparent border-2 border-amber-200 rounded-2xl focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-200"
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={searchMeal}
            className="bg-amber-200 text-orange-600 font-semibold px-6 py-3 rounded-2xl shadow-md hover:bg-amber-300 hover:shadow-lg transition-all duration-300"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-lg sm:text-xl font-semibold text-orange-500 animate-pulse">
            Loading Recipes...
          </p>
        )}

        {/* Meal Card */}
        {meal && !loading && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-10 shadow-xl border border-orange-100">
            <h3 className="text-2xl sm:text-3xl font-bold text-orange-600 mb-6 text-center">
              {meal.strMeal}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-60 sm:h-72 md:h-80 object-cover rounded-3xl shadow-lg border-4 border-amber-100"
              />

              <div className="text-gray-700 space-y-3 sm:space-y-4">
                <p className="text-base sm:text-lg">
                  <span className="font-bold">Category:</span>{" "}
                  {meal.strCategory}
                </p>
                <p className="text-base sm:text-lg">
                  <span className="font-bold">Origin:</span> {meal.strArea}
                </p>

                <div className="max-h-52 sm:max-h-60 overflow-y-auto pr-2 text-sm sm:text-base leading-relaxed bg-orange-50/60 p-4 rounded-xl shadow-inner border border-orange-100">
                  <span className="font-bold text-orange-600">
                    Instructions:
                  </span>{" "}
                  {meal.strInstructions}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* No Result */}
        {!loading && searched && !meal && (
          <p className="mt-12 text-center text-orange-400 text-lg sm:text-2xl italic">
            No meal found... Try another search 🌸
          </p>
        )}
      </div>
    </div>
  );
};

export default Recipe;
