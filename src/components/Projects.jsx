import { content } from "../Content";

const Projects = () => {
  const { Projects } = content;

  return (
    <section className="bg-bg_light_primary" id="projects">
      <div className="md:container px-5 pt-14 min-h-screen flex flex-col justify-between">
        <div>
          <h2 className="title" data-aos="fade-down">
            {Projects.title}
          </h2>
          <h4 className="subtitle" data-aos="fade-down">
            {Projects.subtitle}
          </h4>
          <br />
        </div>

        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-aos="fade-up"
        >
          {Projects.project_content.map((project, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 200}
              className="bg-white rounded-3xl p-5 border-b-8 border-[#FAF9FD] shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="rounded-xl h-48 w-full object-cover"
              />
              <div className="flex flex-col gap-2 mt-4">
                <h5 className="font-bold text-lg text-gray-800 font-Poppins">
                  {project.title}
                </h5>
                {project.desc && (
                  <p className="text-sm text-gray-600">{project.desc}</p>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-[20px] text-center px-8 py-2.5 border border-primary text-primary font-medium rounded-full hover:bg-dark_primary transition hover:text-white"
                  >
                    Visit Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
