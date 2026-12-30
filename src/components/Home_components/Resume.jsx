import defaultResume from "../../assets/Dhruv_Rajput_Resume.pdf";
import { FaDownload, FaFilePdf } from "react-icons/fa";
import { usePortfolio } from "../../context/usePortfolio";

const Resume = () => {
  const { portfolio } = usePortfolio();
  const resumeUrl = portfolio.resume?.url || defaultResume;
  const description =
    portfolio.resume?.description ||
    "Interested in my work? View or download my latest resume to learn more about my education, technical skills, and projects.";

  return (
    <section
      id="resume"
      className="bg-(--bg-primary) py-10 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-5xl mx-auto">

        <div className="bg-(--bg-card) border border-(--border) rounded-3xl shadow-xl p-6 md:p-9 text-center">

          {/* PDF Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-(--bg-secondary) flex items-center justify-center">
              <FaFilePdf className="text-4xl text-(--primary)" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold text-(--text-primary)">
            Resume
          </h2>

          {/* Description */}
          <p className="mt-3 text-(--text-secondary) text-base leading-7 max-w-2xl mx-auto">
            {description}
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-4">

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-(--primary) hover:bg-(--primary-hover) text-(--text-primary) font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <FaFilePdf />
              View Resume
            </a>

            <a
              href={resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border-2 border-(--primary) text-(--primary) hover:bg-(--primary) hover:text-(--text-primary) font-semibold text-sm sm:text-base transition-all duration-300"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Resume;