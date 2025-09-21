import React from "react";

export default function Destination({ name, image, text, distance, time }) {
  return (
    <div className="flex flex-col justify-center items-center text-white m-3.5 p-3 max-w-2xl">
      <img src={image} alt={name} className="h-60 w-60 object-contain my-3" />
      <h1 className="font-bold text-3xl mb-4">{name}</h1>
      <p className="text-center">{text}</p>

      <hr className="w-3/4 my-6 border-gray-600" />

      <div className="flex gap-8 text-gray-300">
        <div className="text-center">
          <h2 className="text-sm">AVG. DISTANCE</h2>
          <p className="font-bold text-2xl">{distance}</p>
        </div>
        <div className="text-center">
          <h2 className="text-sm">EST. TIME TRAVEL</h2>
          <p className="font-bold text-2xl">{time}</p>
        </div>
      </div>
    </div>
  );
}
