import Image from "next/image";

export default function MyStory() {
  return (
    <section className="pt-16 pb-10 sm:pt-20 lg:pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10">

        {/* LEFT - HEADING & TWO IMAGES */}
        <div>
          <span className="text-sm font-bold uppercase tracking-[2px] text-[#7900D8]">
            My Journey
          </span>

          <h2 className="mt-3 text-[clamp(32px,3.5vw,48px)] font-bold leading-tight text-[#171321]">
            A Little About
            <span className="block text-[#7900D8]">
              My Story.
            </span>
          </h2>

          {/* IMAGE COLLAGE */}
          <div className="relative mt-10 mx-auto max-w-[480px]">

            {/* Background Decorative Shape */}
            <div className="absolute left-0 top-5 h-[85%] w-[80%] rounded-[30px] border-2 border-purple-200" />

            {/* Main Image */}
            <div className="relative z-10 w-[78%] overflow-hidden rounded-[26px] border-[10px] border-[#EEE5FA] shadow-xl shadow-purple-100">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/20261124_172654 (1).webp"
                  alt="Vishnu Gurjar"
                  fill
                  sizes="(max-width: 768px) 80vw, 350px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Second Image */}
            <div className="absolute bottom-[-25px] right-0 z-20 w-[48%] overflow-hidden rounded-[22px] border-[8px] border-white shadow-2xl shadow-purple-200">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/IMG_0101_072646 (1).webp"
                  alt="Vishnu Gurjar - Creative Journey"
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -right-2 -top-5 z-0 h-16 w-16 rounded-full bg-purple-100" />

            {/* Experience Badge */}
            {/* <div className="absolute bottom-4 left-[55%] z-30 rounded-2xl bg-[#7900D8] px-4 py-3 text-white shadow-lg">
              <p className="text-xl font-bold">Creative</p>
              <p className="text-xs font-medium">Designer & Developer</p>
            </div> */}

          </div>
        </div>

        {/* RIGHT - STORY CONTENT */}
        <div className="space-y-5 text-base leading-8 text-gray-600 sm:text-lg">

          <p>
            Hello! I'm Vishnu Gurjar, a Creative Designer and Full Stack
            Developer passionate about transforming ideas into impactful
            digital experiences. My journey combines creativity,
            continuous learning and technology.
          </p>

          <p>
            I started my graphic design journey as a self-taught designer,
            learning through YouTube tutorials and practicing independently.
            With dedication and creativity, I developed my skills in
            designing engaging graphics, marketing materials and brand
            identities.
          </p>

          <p>
            Over time, I got the opportunity to work on graphic design
            projects for companies and organizations like
            <span className="font-semibold text-[#171321]">
              {" "}Wakefit, Soraya Jewels, K2 Fashion, Indian Navy
            </span>
            {" "}and others. These experiences helped me understand
            professional design requirements and deliver creative solutions.
          </p>

          <p>
            Along with graphic design, I developed an interest in web
            development. To strengthen my technical skills, I completed
            a MERN Stack Development course from
            <span className="font-semibold text-[#171321]">
              {" "}WsCube Tech.
            </span>
            {" "}There, I learned modern web development technologies
            and how to build full-stack web applications.
          </p>

          <p>
            Today, I combine my design knowledge with development skills
            to create visually appealing, responsive and functional
            digital experiences. I believe in continuous learning,
            improving my craft and bringing every idea to life.
          </p>

        </div>
      </div>
    </section>
  );
}