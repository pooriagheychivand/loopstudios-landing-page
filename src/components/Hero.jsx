import desktopHero from "../assets/images/desktop/image-hero.jpg";
import mobileHero from "../assets/images/mobile/image-hero.jpg";

function Hero() {
  return (

    <section className="relative">

      <picture>

        <source
          media="(max-width: 768px)"
          srcSet={mobileHero}
        />

        <img
          src={desktopHero}
          alt="Immersive experiences"
          className="w-full h-[500px] md:h-[650px] object-cover"
        />

      </picture>

      <div className="absolute inset-0 bg-black/20"></div>

      <div className="absolute bottom-10 left-6 md:bottom-16 md:left-[10%]">

        <h1 className="border border-white text-white text-3xl md:text-6xl uppercase font-light p-6 max-w-xl leading-tight">

          Immersive
          <br />

          Experiences
          <br />

          That Deliver

        </h1>

      </div>

    </section>

  );
}

export default Hero;