export default function Hero() {
  return (
    <section className="bg-black/50 py-32 text-center md:py-40">
      <div className="mx-auto w-[90%] max-w-6xl">
        <h1 className="text-4xl font-bold text-accent md:text-5xl">
          Hi, I'm <span className="text-accent">Habtamu Teamr</span>
        </h1>
        <p className="mt-3 text-lg text-white md:text-xl">
          A Creative Web Developer & Designer
        </p>
        <a
          href="#projects"
          className="mt-6 inline-block rounded-md bg-accent px-6 py-3 font-bold text-accent-dark transition-colors duration-300 hover:bg-accent-dark hover:text-accent"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
