import React, { useState } from "react";
import Destination from "./Destination";
import MoonImg from "./assets/Moon.png";
import MarsImg from "./assets/Mars.png";
import EuropaImg from "./assets/Europa.png";
import TitanImg from "./assets/Titan.png";

const DESTINATIONS = [
  {
    id: "moon",
    name: "MOON",
    image: MoonImg,
    text: "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 KM",
    time: "3 DAYS",
  },
  {
    id: "mars",
    name: "MARS",
    image: MarsImg,
    text: "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 MILL. KM",
    time: "9 MONTHS",
  },
  {
    id: "europa",
    name: "EUROPA",
    image: EuropaImg,
    text: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 MILL. KM",
    time: "3 YEARS",
  },
  {
    id: "titan",
    name: "TITAN",
    image: TitanImg,
    text: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.18 BIL KM",
    time: "7 YEARS",
  },
];
export default function Travels() {
  const [selectedId, setSelectedId] = useState(DESTINATIONS[0].id);
  const selected = DESTINATIONS.find((d) => d.id === selectedId);
  return (
    <div className="bg-[url('/Destination_bg.jpg')] bg-cover min-h-screen">
      <div className="flex justify-center gap-4 my-4 font-bellefair">
        <h1 className="text-gray-400 mt-4 font-barlow">01</h1>
        <h1 className="text-gray-200 text-l mt-4 font-barlow">PICK YOUR DESTINATION</h1>
      </div>

      <nav className="flex justify-center items-center">
        <ul className="flex justify-center items-center gap-3 border-gray-400 p-3">
          {DESTINATIONS.map((d) => (
            <li key={d.id}>
              <button
                onClick={() => setSelectedId(d.id)}
                className={`px-3 py-1 rounded ${
                  selectedId === d.id
                    ? "text-white border-b-2 border-white"
                    : "text-gray-400 hover:text-white"
                }`}
                aria-pressed={selectedId === d.id}
              >
                {d.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex justify-center">
        <Destination
          name={selected.name}
          image={selected.image}
          text={selected.text}
          distance={selected.distance}
          time={selected.time}
        />
      </div>
    </div>
  );
}
