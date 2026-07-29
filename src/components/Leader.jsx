import leaderImageDesktop from "../assets/images/desktop/image-interactive.jpg";
import leaderImageMobile from "../assets/images/mobile/image-interactive.jpg";

function Leader() {
  return (
    <section className="px-6 py-16 md:py-20">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start">

        <img
          src={leaderImageMobile}
          alt="Leader in interactive VR"
          className="w-full md:hidden"
        />

        <img
          src={leaderImageDesktop}
          alt="Leader in interactive VR"
          className="hidden md:block md:w-1/2"
        />

        <div className="bg-white p-8 md:p-12 md:w-1/2 mt-8 md:mt-0">

          <h2 className="text-3xl md:text-4xl uppercase font-light">
            The Leader in Interactive VR
          </h2>

          <p className="mt-6 text-gray-500 leading-7">
            Founded in 2011, Loopstudios has been producing world-class
            virtual reality projects for some of the best companies around
            the globe. Our award-winning creations have transformed
            businesses through digital experiences that bind to their brand.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Leader;