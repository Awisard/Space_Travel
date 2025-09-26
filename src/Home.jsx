import { useState } from "react";
import Section from "./Section";
import mercury from './assets/mercury.png';
import Sun from './assets/Sun.png';
import Venus from './assets/Venus.png';
import Earth from './assets/Earth.png';
import Mars from './assets/Mars.png';
import Jupiter from './assets/Jupiter.png';
import Saturn from './assets/Saturn.png';
import Uranus from './assets/Uranus.png';
import Neptune from './assets/Neptune.png';
import Pluto from './assets/Pluto.png';

export default function Home() {
    const [showPlanets, setShowPlanets] = useState(false);
    return(
        <>
            <div className="bg-[url('/bg_small.jpg')] bg-cover bg-center min-h-screen w-full">
                <div className="flex flex-col justify-center items-center text-white px-4">
                <h1 className="text-2xl m-3 font-barlow">So you want to Travel</h1>
                <h2 className="text-3xl m-3 font-bellefair font-bold">Space</h2>
                <p className="text-justify m-3 font-barlow">Let's face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. well sit back, and relax because we'll give youa truly out of this world exprience!</p>
            </div>
            <div className="flex justify-center items-center m-6 p-2">
                    <button
                        onClick={() => setShowPlanets(!showPlanets)}
                        className="bg-white font-bellefair rounded-full flex items-center justify-center w-32 h-32 text-black font-bold shadow-lg hover:scale-110 transition-transform"
                    >
                        {showPlanets ? "Hide" : "Explore"}
                    </button>
            </div>
            {showPlanets && (
                    <>

            <h2 className="font-bold text-white text-justify font-barlow p-4">🌌 The Solar System is our cosmic neighborhood, a collection of planets orbiting the Sun, each at vastly different distances from Earth. These distances are not constant (because both Earth and the other planets are in motion), so what we usually refer to are <bold>average distances</bold> in kilometers. They provide a sense of scale for just how immense space really is.</h2> 
            <div className="md:grid md:grid-cols-2 lg:grid lg:grid-cols-3 lg:justify-items-center lg:items-center flex flex-col justify-center items-center min-h-screen w-full p-3">
                
                <Section
                        name="Sun"
                        image={Sun}
                        text="At the very heart of our Solar System, the Sun is a giant ball of hot plasma, the engine that powers life on Earth. It makes up 99.8% of the Solar System’s total mass and provides the heat and light that every planet, moon, and comet depends on."
                        distance="150 Million KM"
                />
                <Section
                        name="Mercury"
                        image={mercury}
                        text="The smallest planet and closest to the Sun, Mercury is actually not the closest on average to Earth. Still, it races around the Sun so fast that it’s never too far away."
                        distance="92 Million KM"
                />
                <Section
                    name="Venus"
                    image={Venus}
                    text="Our “sister planet” in size and composition, Venus is the closest planetary neighbor, but its thick toxic atmosphere makes it a blistering hot world."
                    distance="42 Million KM"
                />
                <Section
                    name="Earth"
                    image={Earth}
                    text="Our home planet, the only known world to harbor life"
                    distance="0 KM"
                />
                <Section
                    name="Mars"
                    image={Mars}
                    text="Often called the “Red Planet,” Mars is humanity’s next best hope for exploration and maybe even settlement."
                    distance="78 Million KM"
                />
                
                <Section
                    name="Jupiter"
                    image={Jupiter}
                    text="The giant of the Solar System. Its sheer mass helps shield Earth from comets and asteroids, but its swirling storms are bigger than our whole planet."
                    distance="628 Million KM"
                />
                <Section
                    name="Saturn"
                    image={Saturn}
                    text="Famous for its dazzling rings, Saturn is a breathtaking world of gas and ice far out beyond Jupiter."
                    distance="1.2 Billion KM"
                />
                <Section
                    name="Uranus"
                    image={Uranus}
                    text="A pale-blue ice giant tilted so far on its side that it practically rolls around the Sun."
                    distance="2.6 Billion KM"
                />
                <Section
                    name="Neptune"
                    image={Neptune}
                    text="The most distant planet, a deep-blue giant whipped by supersonic winds. It represents the edge of our planetary system"
                    distance="4.3 Billion KM"
                />
                
                    <Section
                        name="Pluto"
                        image={Pluto}
                        text="Once the ninth planet, Pluto is now classified as a dwarf planet in the Kuiper Belt. Despite its “demotion,” Pluto captures our imagination with its icy mountains, nitrogen glaciers, and a thin blue atmosphere."
                        distance="5.9 Billion KM"
                        
                    />
                    </div>
                    </>
                )}
            </div>
        </>
    );
}