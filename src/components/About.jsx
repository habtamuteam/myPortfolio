import { cvFile } from "../data";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto w-[90%] max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-white">About Me</h2>
        <div className="flex flex-col items-center gap-10 rounded-xl bg-black/50 p-8 md:flex-row md:p-10">
          <div className="flex-1">
            <h3 className="mb-3 text-2xl font-semibold text-accent">
              Hi, I'm Habtamu Teamr
            </h3>
            <p className="text-white/90">
              I am a web developer and designer based in Addis Abeba,
              Ethiopia. I have a passion for web design and love to create
              for web and mobile devices. I am a self-taught developer and I
              am always looking for new technologies to learn and master. I
              have a strong foundation in web development and design and I
              am always looking to improve my skills and learn new things.
            </p>
            <a
              href={cvFile}
              download="Habtamu_Teamr_CV.pdf"
              className="mt-5 inline-block rounded-md bg-accent px-6 py-3 font-bold text-accent-dark transition-colors duration-300 hover:bg-accent-dark hover:text-accent"
            >
              Download CV
            </a>
          </div>
          <div className="flex-1 text-center">
            <img
              src="/assets/images/profile.jpg"
              alt="Habtamu Teamr"
              className="mx-auto w-full max-w-[300px] rounded-xl border-4 border-accent object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
