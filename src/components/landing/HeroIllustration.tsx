import hero from "../../assets/illustrations/hero.png";

const HeroIllustration = () => {
  return (
    <div className="flex h-[620px] w-[620px] items-center justify-center">

      <img
        src={hero}
        alt="HerHealth Illustration"
        className="w-full max-w-[600px] object-contain drop-shadow-2xl"
      />

    </div>
  );
};

export default HeroIllustration;