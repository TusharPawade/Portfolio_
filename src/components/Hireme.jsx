import { content } from "../Content";

const Hireme = () => {
  const { Hireme } = content;

  return (
    <section className="bg-bg_light_primary">
      <div className="md:container px-5 pt-14">
        <h2 className="title" data-aos="fade-down">
          {Hireme.title}
        </h2>
        <h4 className="subtitle" data-aos="fade-down">
          {Hireme.subtitle}
        </h4>
        <br />
        <div className="flex items-center md:flex-row flex-col-reverse">
          {/* LEFT: Image 1 */}
          <div
            className="md:w-2/3 w-full flex justify-left items-center h-[32rem]"
            data-aos="fade-right"
          >
            <img
              src={Hireme.image1}
              alt="..."
              className="w-full max-w-[600px] h-full object-contain md:block hidden"
            />
          </div>

          <div
            data-aos="fade-left"
            className="mr-[7rem] md:w-1/2 w-full h-[20rem] flex flex-col justify-center
              border-2 border-dark_primary p-6 shadow-sm rounded-xl rounded-br-[8rem] sm:min-w-[22rem]"
          >
            <p className="leading-7">{Hireme.para}</p>
            <br />
              <a className="btn text-center bg-dark_primary text-white hover:bg-white transition hover:text-dark_primary"
            href="#contact"
            >
            {Hireme.btnText}
          </a>
              
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hireme;


