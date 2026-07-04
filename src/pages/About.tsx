import { motion } from "framer-motion";

import ishra from "../assets/illustrations/ishra.png";

const About = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF8FB]">

      {/* ---------------- Background Glow ---------------- */}

      <div className="absolute left-[-150px] top-20 h-[420px] w-[420px] rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="absolute right-[-150px] top-40 h-[520px] w-[520px] rounded-full bg-pink-100 blur-[130px]" />

      {/* ---------------- HERO ---------------- */}

      <section className="relative mx-auto flex max-w-[1500px] items-start justify-between gap-20 px-8 pt-10 pb-24">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >

          <p className="mb-5 text-lg font-semibold uppercase tracking-widest text-pink-500">
            ABOUT HERHEALTH
          </p>

          <h1 className="text-7xl font-black leading-tight text-[#231942]">

            Empowering Every

            <span className="block text-pink-500">
              Woman,
            </span>

            Every Day.

          </h1>

          <div className="mt-8 h-1 w-24 rounded-full bg-pink-500"></div>

          <div className="mt-10 rounded-[28px] bg-white p-8 shadow-[0_10px_35px_rgba(255,105,180,.08)]">

  <h3 className="text-3xl font-bold text-[#231942]">
    🌸 Our Goal
  </h3>

  <p className="mt-5 text-lg leading-9 text-gray-600">
    HerHealth was created with one simple mission —
    to make women's health tracking beautiful,
    supportive and easy to understand.

    We believe every woman deserves a safe space to
    understand her cycle, track her mood, build healthy
    habits and care for herself without confusion or stigma.
  </p>

  <div className="mt-8 grid grid-cols-2 gap-5">

    <div className="rounded-2xl bg-pink-50 p-5">

      <h4 className="font-bold text-pink-600">
        🎯 Mission
      </h4>

      <p className="mt-2 text-gray-600">
        Empower women through smart, personalized health
        tracking and self-care.
      </p>

    </div>

    <div className="rounded-2xl bg-pink-50 p-5">

      <h4 className="font-bold text-pink-600">
        💖 Vision
      </h4>

      <p className="mt-2 text-gray-600">
        Create a world where every woman feels informed,
        confident and supported in her wellness journey.
      </p>

    </div>

    <div className="rounded-2xl bg-pink-50 p-5">

      <h4 className="font-bold text-pink-600">
        🌷 Values
      </h4>

      <p className="mt-2 text-gray-600">
        Compassion • Privacy • Simplicity • Inclusivity
      </p>

    </div>

    <div className="rounded-2xl bg-pink-50 p-5">

      <h4 className="font-bold text-pink-600">
        🚀 Future
      </h4>

      <p className="mt-2 text-gray-600">
        AI insights, health analytics, wearable integration
        and a stronger community for women.
      </p>

    </div>

  </div>

</div>

        </motion.div>

        {/* RIGHT */}

        {/* RIGHT - Meet the Developer */}

<motion.div
  initial={{ opacity: 0, x: 60 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="relative"
>

  <div className="absolute -inset-8 rounded-[50px] bg-pink-200/40 blur-[80px]" />

  <div className="relative flex gap-10 rounded-[40px] bg-white p-8 shadow-[0_20px_60px_rgba(255,105,180,.18)]">

    <img
  src={ishra}
  alt="Ishra S Jain"
  className="h-[560px] w-[360px] rounded-[30px] object-cover flex-shrink-0"
/>

<div className="flex flex-col justify-center">
      <p className="text-left text-sm font-semibold uppercase tracking-[4px] text-pink-500">
        Meet the Developer
      </p>

      <h2 className="mt-3 text-left text-5xl font-black text-[#231942]">
        Ishra S Jain
      </h2>

      <p className="mt-3 text-left text-xl font-semibold text-pink-500">
  💻 Frontend Developer • UI/UX Enthusiast • Final Year B.Tech CSE Student
</p>

      <p className="mt-8 max-w-md text-left text-lg leading-9 text-gray-600">

Hi! I'm <span className="font-bold text-pink-500">Ishra S Jain</span>,
a passionate Frontend Developer and final-year Computer Science student.

HerHealth started as a project, but it quickly became something much more meaningful to me.
I wanted to create an experience where women could track their health in a space that feels calming,
beautiful and supportive—not clinical or overwhelming.

Every screen, animation and interaction in HerHealth has been thoughtfully designed by me using
React, TypeScript and Tailwind CSS with a strong focus on user experience.

</p>

      <div className="mt-10">



</div>

    </div>

  </div>

  <div className="mt-10 rounded-[30px] bg-pink-50 p-8">

<h3 className="text-2xl font-bold text-[#231942]">
🌸 My Goal
</h3>

<p className="mt-5 leading-8 text-gray-600">

To build digital products that combine clean design,
smooth user experience and meaningful impact.

I believe technology should solve real problems while
making people smile every time they use it.

</p>

</div>

<div className="mt-8 rounded-[30px] border border-pink-100 bg-white p-8 shadow-md">

<p className="text-xl italic leading-9 text-gray-600">

"Good design isn't just about how an application looks—
it's about how it makes people feel."

</p>

<p className="mt-5 font-bold text-pink-500">

— Ishra S Jain 💖

</p>

</div>
</motion.div>

      </section>
{/* Footer */}

<footer className="mt-24 border-t border-pink-100 bg-white py-16">

  <div className="mx-auto max-w-7xl px-8 text-center">

    <h2 className="text-4xl font-black text-[#231942]">
      Built with
      <span className="mx-2 text-pink-500">💖</span>
      by
      <span className="ml-2 text-pink-500">
        Ishra S Jain
      </span>
    </h2>

    <p className="mt-5 text-lg text-gray-500">
      Thank you for visiting HerHealth.
      <br />
      Designed to make every woman's wellness journey
      more beautiful, simple and empowering.
    </p>

    <div className="mt-10 flex justify-center gap-5">

      <a
        href="https://github.com/ishrasjain"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-[#231942] px-8 py-3 font-semibold text-white transition hover:scale-105"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/ishrasjain/"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full bg-pink-500 px-8 py-3 font-semibold text-white transition hover:scale-105"
      >
        LinkedIn
      </a>

    </div>

    <p className="mt-10 text-sm text-gray-400">
      © {new Date().getFullYear()} HerHealth. All Rights Reserved.
    </p>

  </div>

</footer>
    </main>
  );
};

export default About;

{/* ================= VALUES ================= */}

<section className="mx-auto mt-28 max-w-[1450px] px-8">

  <motion.div
    initial={{ opacity:0,y:40 }}
    whileInView={{ opacity:1,y:0 }}
    transition={{ duration:.8 }}
    viewport={{ once:true }}
    className="text-center"
  >

    <p className="text-lg font-semibold uppercase tracking-[5px] text-pink-500">
      OUR VALUES
    </p>

    <h2 className="mt-5 text-6xl font-black text-[#231942]">
      What We Stand For
    </h2>

    <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-gray-500">

      Every feature inside HerHealth is designed with empathy,
      privacy and care so every woman feels supported
      throughout her wellness journey.

    </p>

  </motion.div>

  <div className="mt-16 grid grid-cols-4 gap-8">

    {/* Card */}

    {[
      {
        emoji:"💖",
        title:"Empathy First",
        text:"Every woman experiences health differently. We build with compassion and understanding."
      },

      {
        emoji:"🔒",
        title:"Privacy & Trust",
        text:"Your health information belongs to you. Your data stays private and secure."
      },

      {
        emoji:"🧬",
        title:"Science Backed",
        text:"Predictions are based on menstrual cycle science and trusted health practices."
      },

      {
        emoji:"🌸",
        title:"Inclusive",
        text:"HerHealth is built for women of every background and every stage of life."
      }

    ].map((item,index)=>(

      <motion.div

        key={index}

        initial={{ opacity:0,y:40 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{
          delay:index*.15,
          duration:.6
        }}

        viewport={{ once:true }}

        className="group rounded-[35px] bg-white p-10 shadow-[0_15px_50px_rgba(255,105,180,.08)] transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(255,105,180,.18)]"

      >

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-4xl transition group-hover:scale-110">

          {item.emoji}

        </div>

        <h3 className="mt-8 text-3xl font-bold text-[#231942]">

          {item.title}

        </h3>

        <p className="mt-5 text-lg leading-9 text-gray-500">

          {item.text}

        </p>

      </motion.div>

    ))}

  </div>

</section>

{/* ================= STATS ================= */}

<section className="mx-auto mt-28 max-w-[1450px] px-8">

  <div className="rounded-[40px] bg-gradient-to-r from-pink-500 via-pink-400 to-pink-300 p-16 text-white shadow-[0_20px_60px_rgba(255,105,180,.25)]">

    <div className="grid grid-cols-4 gap-10">

      <motion.div
        whileHover={{ scale:1.08 }}
        className="text-center"
      >

        <div className="text-6xl">
          👩
        </div>

        <h3 className="mt-5 text-5xl font-black">
          100+
        </h3>

        <p className="mt-3 text-xl">
          Women Inspired
        </p>

      </motion.div>

      <motion.div
        whileHover={{ scale:1.08 }}
        className="text-center"
      >

        <div className="text-6xl">
          🌸
        </div>

        <h3 className="mt-5 text-5xl font-black">
          1K+
        </h3>

        <p className="mt-3 text-xl">
          Cycles Logged
        </p>

      </motion.div>

      <motion.div
        whileHover={{ scale:1.08 }}
        className="text-center"
      >

        <div className="text-6xl">
          ❤️
        </div>

        <h3 className="mt-5 text-5xl font-black">
          100%
        </h3>

        <p className="mt-3 text-xl">
          Built with Love
        </p>

      </motion.div>

      <motion.div
        whileHover={{ scale:1.08 }}
        className="text-center"
      >

        <div className="text-6xl">
          ⭐
        </div>

        <h3 className="mt-5 text-5xl font-black">
          4.9
        </h3>

        <p className="mt-3 text-xl">
          User Experience
        </p>

      </motion.div>

    </div>

  </div>

</section>