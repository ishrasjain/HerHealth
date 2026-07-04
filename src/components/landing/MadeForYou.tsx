import hero from "../../assets/illustrations/hero.png";
import {
  ShieldCheck,
  HeartHandshake,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    text: "Your health data stays protected with industry-standard security.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Care",
    text: "Receive reminders, wellness tips, and cycle insights tailored to you.",
  },
  {
    icon: BarChart3,
    title: "Smart Insights",
    text: "Understand your body better through trends and beautiful analytics.",
  },
];

const MadeForYou = () => {
  return (
    <section className="mx-auto mt-24 max-w-[1450px] px-8">
      <div className="rounded-[42px] bg-white p-12 shadow-[0_15px_45px_rgba(255,79,145,.10)]">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left */}
          <div className="flex items-center gap-10">

            <img
  src={hero}
  alt="HerHealth"
  className="w-[340px] rounded-3xl object-contain"
 />

            <div>

              <span className="rounded-full bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-500">
                🌸 Designed For Women
              </span>

              <h2 className="mt-5 text-5xl font-extrabold leading-tight text-[#231942]">
                Made For You,
                <br />
                <span className="bg-gradient-to-r from-pink-500 to-pink-300 bg-clip-text text-transparent">
                  Because You Matter
                </span>
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-500">
                Track your cycle, understand your body,
                monitor hydration, journal your thoughts,
                and build healthier habits—all in one place.
              </p>

            </div>

          </div>

          {/* Right */}

          <div className="space-y-6">

            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5 rounded-3xl bg-pink-50 p-6"
                >

                  <div className="rounded-2xl bg-white p-4 shadow">
                    <Icon
                      className="text-pink-500"
                      size={30}
                    />
                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-[#231942]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-gray-500">
                      {item.text}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
};

export default MadeForYou;