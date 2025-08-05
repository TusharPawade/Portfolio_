import { content } from "../Content";

const About = () => {
  const { About } = content;

  return (
    <section className="bg-bg_light_primary" id="about">
      <div className="md:container px-5 py-14 flex flex-col md:flex-row items-center gap-10">
        <img
          src={About.image}
          alt="About"
          className="w-full md:w-1/2 rounded-xl object-cover shadow-lg"
          data-aos="fade-right"
        />
        <div data-aos="fade-left" className="md:w-1/2">
          <h2 className="title">{About.title}</h2>
          <h4 className="subtitle">{About.subtitle}</h4>
          <p className="text-gray-700 mt-4 whitespace-pre-line">{About.description}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
