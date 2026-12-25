import { forwardRef } from "react";

const AboutSection = forwardRef<HTMLElement>(
  (props, ref) => {
    return (
      <section ref={ref} id="about" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-poppins font-bold text-center mb-16 text-glow text-[#00DDEB] dark:text-[#00DDEB]">About Me</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="card rounded-xl p-6 md:p-8 dark:text-gray-800">
              <p className="text-lg leading-relaxed mb-6">
                AI & Data Science graduate focused on applied AI, LLM-enabled applications, computer vision, and full-stack software engineering. I build practical systems with an emphasis on clear technical boundaries, reliable workflows, and responsible data handling.
              </p>
              <div className="mt-6">
                <h3 className="text-xl font-poppins font-semibold mb-4 text-[#00DDEB]">Education</h3>
                <div className="space-y-4">
                  <div className="card p-4 rounded-lg dark:text-gray-800">
                    <h4 className="font-medium">B.Tech in AI & Data Science</h4>
                    <p className="text-gray-400 dark:text-gray-600">Excel Engineering College (2022-2026)</p>
                    <p className="text-[#00DDEB]">CGPA: 9.6</p>
                  </div>
                  
                  <div className="card p-4 rounded-lg dark:text-gray-800">
                    <h4 className="font-medium">HSC</h4>
                    <p className="text-gray-400 dark:text-gray-600">Kongu Vellalar Matric Hr Sec School (2021-2022)</p>
                    <p className="text-[#00DDEB]">89%</p>
                  </div>
                  
                  <div className="card p-4 rounded-lg dark:text-gray-800">
                    <h4 className="font-medium">SSLC</h4>
                    <p className="text-gray-400 dark:text-gray-600">Kongu Vellalar Matric Hr Sec School (2019-2020)</p>
                    <p className="text-[#00DDEB]">70%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
);

AboutSection.displayName = "AboutSection";

export default AboutSection;
