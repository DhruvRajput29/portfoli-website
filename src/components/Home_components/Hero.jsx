import profile from "../../assets/dhruv-rajput.webp";
import defaultResume from "../../assets/Dhruv_Rajput_Resume.pdf";
import { usePortfolio } from "../../context/usePortfolio";

const Hero = () => {
  const { portfolio } = usePortfolio();
  const resumeUrl = portfolio.resume?.url || defaultResume;

  const handleShare = async () => {
    const portfolioUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Dhruv Rajput - Portfolio",
          text: "Check out my portfolio!",
          url: portfolioUrl,
        });
      } catch (error) {
        alert("it's not working devloper will solve this");
      }
    } else {
      try {
        await navigator.clipboard.writeText(portfolioUrl);
        alert("Portfolio link copied!");
      } catch (error) {
        alert("Unable to copy portfolio link.");
      }
    }
  };

  return (
    <section className="bg-(--bg-primary) text-(--text-primary) px-6 sm:px-10 lg:px-16 py-8 lg:py-10 flex items-center m-0">
      <div className="max-w-6xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-12">

        {/* Left */}
        <div className="text-center lg:text-left max-w-xl">

          <p className="text-base sm:text-lg text-(--primary) font-medium mb-2">
            Hello, I'm
          </p>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight">
            Dhruv Rajput
          </h1>

          <h2
            id="typing"
            className="mt-3 text-xl sm:text-2xl text-(--text-secondary)"
          >
            Full Stack Developer
          </h2>

          <p className="mt-5 text-(--text-secondary) text-base leading-7">
            Passionate about building modern, responsive web applications using{" "}
            <span className="text-(--primary) font-semibold">
              React
            </span>
            ,{" "}
            <span className="text-(--primary) font-semibold">
              Node.js
            </span>
            ,{" "}
            <span className="text-(--primary) font-semibold">
              PHP
            </span>
            ,{" "}
            <span className="text-(--primary) font-semibold">
              MySQL
            </span>
            , and JavaScript.
          </p>

      

{/* Buttons */}
<div className="mt-7 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

  {/* View Projects */}
  <a
    href="/projects"
    className="px-6 py-2.5 rounded-xl text-base text-(--text-primary) border-2 border-(--primary) font-semibold transition-colors duration-300 hover:bg-(--primary) hover:border-(--primary) hover:text-white"
  >
    View Projects
  </a>

  {/* View Resume */}
  <a
    href={resumeUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="px-6 py-2.5 rounded-xl text-base bg-(--secondary) text-(--text-primary) border-2 border-(--secondary) font-semibold transition-colors duration-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white"
  >
    View Resume
  </a>

  {/* Share Portfolio */}
  <button
    type="button"
    onClick={handleShare}
    className="px-6 py-2.5 rounded-xl text-base bg-(--accent) text-(--text-primary) border-2 border-(--accent) font-semibold transition-colors duration-300 hover:bg-green-600 hover:border-green-900 hover:text-white cursor-pointer"
  >
    Share Portfolio
  </button>

</div>


        </div>

        {/* Right */}
        <div className="flex justify-center ">

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-(--primary) blur-3xl opacity-20"></div>

            <img
              src={profile}
              alt="Dhruv Rajput"
              width="600"
              height="738"
              fetchPriority="high"
              decoding="async"
              className="relative w-52 sm:w-64 lg:w-72 xl:w-80 rounded-full border-(--primary) object-cover"
            />

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;