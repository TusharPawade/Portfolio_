import { content } from "../Content";

const Hero = () => {
  const { hero } = content;

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-5 bg-gradient-to-br from-[#e0f7fa] to-[#f8f9fa]"
    >
      <div className="text-center space-y-6 max-w-3xl" data-aos="fade-down">
        <h1 className="text-5xl font-bold text-gray-800">
          Hi, I'm{" "}
          <span className="text-primary">
            {hero.firstName} {hero.LastName}
          </span>
        </h1>
        <h2 className="text-2xl text-gray-600 font-medium">{hero.title}</h2>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="#contact"
            className="px-8 py-3 border border-primary text-primary font-medium rounded-full hover:bg-dark_primary transition hover:text-white"
          >
            {hero.btnText}
          </a>
          <a
            href="https://drive.google.com/file/d/1wk1EBL1Hlr3ep2mUt1R_jyNx191gZfa3/view?usp=sharing" // replace with your resume file path
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-primary text-primary font-medium rounded-full hover:bg-primary hover:bg-dark_primary transition hover:text-white"
          >
            View Resume
          </a>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-10 pt-10">
          {hero.hero_content.map(
            (item, i) =>
              item.count &&
              item.text && (
                <div
                  key={i}
                  className="text-center"
                  data-aos="fade-up"
                  data-aos-delay={i * 200}
                >
                  <h3 className="text-3xl font-semibold text-primary">
                    {item.count}
                  </h3>
                  <p className="text-gray-600">{item.text}</p>
                </div>
              )
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
