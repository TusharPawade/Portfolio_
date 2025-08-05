import { createElement, useState } from "react";
import { content } from "../Content";
import Modal from "react-modal";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    maxWidth: "23rem",
    width: "90%",
  },
  overlay: {
    padding: "2rem",
  },
};
Modal.setAppElement("#root");

const Skills = () => {
  const { skills } = content;
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectSkill, setSelectSkill] = useState(null);

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  const skillDetails = {
  "HTML": [
    "Defines the structure of web pages.",
    "Uses tags like headings, paragraphs, and links.",
    "Semantic elements improve accessibility.",
    "Core language for frontend development.",
    "Easily integrates with CSS and JavaScript."
  ],
  "CSS": [
    "Styles and formats HTML elements.",
    "Supports layouts using Flexbox and Grid.",
    "Enables responsive designs via media queries.",
    "Handles animations and transitions.",
    "Works with preprocessors like SCSS."
  ],
  "Bootstrap": [
    "A CSS framework for fast UI development.",
    "Offers responsive grid systems.",
    "Includes prebuilt components like modals, cards.",
    "Provides utility classes for spacing and alignment.",
    "Easily customizable with variables."
  ],
  "Tailwind CSS": [
    "Utility-first CSS framework for custom designs.",
    "Encourages component-based styling.",
    "Removes unused styles using PurgeCSS.",
    "Responsive design using mobile-first classes.",
    "Speeds up development without writing custom CSS."
  ],
  "JavaScript": [
    "Adds interactivity to websites.",
    "Handles form validation and DOM manipulation.",
    "Supports asynchronous operations via promises.",
    "Integrates with APIs and servers.",
    "Backbone of frontend frameworks like React."
  ],
  "React js": [
    "Component-based frontend library.",
    "Uses JSX syntax for HTML-in-JS.",
    "Efficient updates via Virtual DOM.",
    "Supports state and props for data flow.",
    "Ideal for single-page applications."
  ],
  "Node js": [
    "JavaScript runtime for backend development.",
    "Supports non-blocking, event-driven architecture.",
    "Handles file systems and databases efficiently.",
    "Runs server-side logic and APIs.",
    "Popular with Express.js and MongoDB."
  ],
  "Rest API": [
    "Interface for frontend-backend communication.",
    "Uses HTTP methods: GET, POST, PUT, DELETE.",
    "JSON used as a standard data format.",
    "Stateless architecture ensures scalability.",
    "Essential for full stack applications."
  ],
  "Postman": [
    "Tool for testing RESTful APIs.",
    "Supports request headers, params, and body.",
    "Automates API tests and monitors performance.",
    "Sends requests with authentication tokens.",
    "Helps debug and document APIs easily."
  ],
  "MySQL": [
    "Relational database system using SQL queries.",
    "Supports complex joins and transactions.",
    "Ensures data integrity via constraints.",
    "Widely used for structured data storage.",
    "Integrates well with Node.js and PHP."
  ],
  "MongoDB": [
    "NoSQL database for flexible schemas.",
    "Stores data in JSON-like documents.",
    "Scalable and suitable for big data apps.",
    "Easy to query using Mongoose with Node.",
    "Works well with real-time applications."
  ],
  "Java": [
    "Object-oriented programming language.",
    "Used in backend, Android, and desktop apps.",
    "Strongly typed and platform-independent.",
    "Offers rich standard libraries and tools.",
    "Ensures security and scalability."
  ],
  "Git": [
    "Version control system for code tracking.",
    "Enables branching, merging, and collaboration.",
    "Keeps project history with commits.",
    "Supports open-source development workflows.",
    "Integrates with GitHub and CI tools."
  ],
  "GitHub": [
    "Platform to host and manage Git repositories.",
    "Enables pull requests, issues, and actions.",
    "Supports collaborative development.",
    "Used for portfolio and open-source visibility.",
    "Offers version control with cloud backup."
  ],
  "MS Excel": [
    "Organizes and analyzes data with spreadsheets.",
    "Supports formulas, charts, and pivot tables.",
    "Useful for budgeting, planning, and reports.",
    "Allows sorting and filtering large data.",
    "Widely used in IT and business operations."
  ]
};

  return (
    <section className="min-h-fit bg-bg_light_primary" id="skills">
      {/* modal */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
      >
        <div className="flex items-center gap-2">
          <img className="h-10" src={selectSkill?.logo} alt="..." />
          <h6>{selectSkill?.name}</h6>
        </div>
        <br />
        <ul className="list-decimal px-4 font-Poppins sm:text-sm text-xs !leading-7">
          {skillDetails[selectSkill?.name]?.map((point, index) => (
            <li key={index}>{point}</li>
          )) || <li>Details coming soon.</li>}
        </ul>
        <br />
        <div className="flex justify-end">
          <button onClick={closeModal} className="btn">
            Close
          </button>
        </div>
      </Modal>

      <div className="md:container px-5  py-14">
        <h2 className="title" data-aos="fade-down">
          {skills.title}
        </h2>
        <h4 className="subtitle" data-aos="fade-down">
          {skills.subtitle}
        </h4>
        <br />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {skills.skills_content.map((skill, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i < 3 ? i * 300 : 0}
              className="bg-white sm:cursor-pointer 
               relative group w-full flex items-center
                gap-5 p-5 max-w-sm rounded-md border-2 border-slate-200"
            >
              <div>
                <img
                  src={skill.logo}
                  alt="..."
                  className="w-10 group-hover:scale-125 duration-200"
                />
              </div>
              <div>
                <h6>{skill.name}</h6>
                <p className="italic">{skill.para}</p>
                <div
                  onClick={() => {
                    setSelectSkill(skill);
                    openModal();
                  }}
                  className="text-xl absolute top-3 right-3"
                >
                  {createElement(skills.icon)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
