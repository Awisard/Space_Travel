import { useState } from "react";
import Rocket from './assets/Rocket.jpg'; 
import Space from './assets/rocket-space.jpg';   
import Capsule from './assets/Capsule.jpg';   
import Technology from "./Technology";

export default function Tools() {
  const [activeIndex, setActiveIndex] = useState(0);

  const technologies = [
    {
      name: "LAUNCH VEHICLE",
      image: Rocket,
      text: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    },
    {
      name: "SPACEPORT",
      image: Space,
      text: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.",
    },
    {
      name: "SPACE CAPSULE",
      image: Capsule,
      text: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    },
  ];

  return (
    <div className="bg-[url('/Technology_bg.jpg')] bg-cover min-h-screen flex justify-center items-center">
      <ul className="flex flex-col space-y-6 mr-10 pl-7 text-white font-bold">
        {technologies.map((_, index) => (
          <li
            key={index}
            className={`cursor-pointer w-12 h-12 flex items-center justify-center rounded-full border transition-all duration-300 ${
              activeIndex === index
                ? "bg-white text-black"
                : "border-white hover:bg-gray-700"
            }`}
            onClick={() => setActiveIndex(index)}
          >
            {index + 1}
          </li>
        ))}
      </ul>

      <Technology
        name={technologies[activeIndex].name}
        image={technologies[activeIndex].image}
        text={technologies[activeIndex].text}
      />
    </div>
  );
}
