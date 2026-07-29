import earthImg from "../assets/images/desktop/image-deep-earth.jpg";
import arcadeImg from "../assets/images/desktop/image-night-arcade.jpg";
import soccerImg from "../assets/images/desktop/image-soccer-team.jpg";
import gridImg from "../assets/images/desktop/image-grid.jpg";
import aboveImg from "../assets/images/desktop/image-from-above.jpg";
import borealisImg from "../assets/images/desktop/image-pocket-borealis.jpg";
import curiosityImg from "../assets/images/desktop/image-curiosity.jpg";
import fisheyeImg from "../assets/images/desktop/image-fisheye.jpg";

const creations = [
  { title: "Deep Earth", image: earthImg },
  { title: "Night Arcade", image: arcadeImg },
  { title: "Soccer Team VR", image: soccerImg },
  { title: "The Grid", image: gridImg },
  { title: "From Up Above VR", image: aboveImg },
  { title: "Pocket Borealis", image: borealisImg },
  { title: "The Curiosity", image: curiosityImg },
  { title: "Make It Fisheye", image: fisheyeImg },
];

function Creations() {
  return (
    <section className="px-6 py-16">

      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <h2 className="text-3xl md:text-4xl uppercase font-light">
            Our Creations
          </h2>

          <button className="border border-black px-8 py-2 uppercase tracking-[4px] w-full md:w-auto">
            See All
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          {creations.map((item) => (

            <div
              key={item.title}
              className="relative"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

              <h3 className="absolute bottom-6 left-6 text-white text-xl md:text-2xl uppercase max-w-[70%] leading-tight">
                {item.title}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Creations;