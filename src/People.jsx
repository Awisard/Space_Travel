import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronRight } from 'lucide-react';
import { ChevronLeft } from 'lucide-react';
import Crew from "./Crew";

import CommanderImg from "./assets/Commander.png";
import SpecialistImg from "./assets/Specialist.png";
import PilotImg from "./assets/Pilot.png";
import EngineerImg from "./assets/Engineer.png";

export default function People() {
  function NextArrow(props) {
    const { onClick } = props;
    return (
      <div
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white cursor-pointer z-20"
        onClick={onClick}
      >
        <ChevronRight />
      </div>
    );
  }

  function PrevArrow(props) {
    const { onClick } = props;
    return (
      <div
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white cursor-pointer z-20"
        onClick={onClick}
      >
        <ChevronLeft />
      </div>
    );
  }

  const settings = {
    dots: true,
    arrows: true,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    nextArrow: <NextArrow />, 
    prevArrow: <PrevArrow />,
    appendDots: (dots) => (
    
      <div
        style={{
          bottom: "0px",
          center: "0px",
          
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
  };

  return (
    <div className="relative lg:w-screen lg:h-auto px-6 min-h-screen min-w-screen">
      <Slider {...settings}>
        <Crew
          title="Commander"
          name="Douglas Hurley"
          image={CommanderImg}
          text="Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2."
        />
        <Crew
          title="Mission Specialist"
          name="MARK SHUTTLEWORTH"
          image={SpecialistImg}
          text="Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist."
        />
        <Crew
          title="Pilot"
          name="Victor Glover"
          image={PilotImg}
          text="Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18. He was a crew member of Expedition 64, and served as a station systems flight engineer."
        />
        <Crew
          title="Flight Engineer"
          name="Anousheh Ansari"
          image={EngineerImg}
          text="Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space."
        />
      </Slider>
    </div>
  );
}
