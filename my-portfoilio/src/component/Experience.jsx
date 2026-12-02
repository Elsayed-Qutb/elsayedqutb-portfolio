import background from "../assets/PurpleWallpaper.png";
import aiesec from '../assets/aiesec.jpg'
import nti from '../assets/nti1.png'
import eamar from '../assets/eamar.png'
import eraasoft from '../assets/eraasoft.jpg'
import commerce from '../assets/commerce.png'

const experiences = [
  {
    id: 1,
    image: eamar,
    type: "Work Experience",
    title: "Marketing Representative",
    company: "Eamar Al-Delta Group",
    date: "August 2026",
    description:
      "Participated in promotional campaigns and marketing activities within shopping malls. Engaged with customers, promoted company offers, and worked toward ticket sales targets.",
    color: "orange",
  },
  {
    id: 2,
    image: aiesec,
    type: "Activity",
    title: "OGV & Sales Member",
    company: "AIESEC",
    date: "July 2025 ",
    description:
      "Promoted international volunteering and cultural exchange opportunities. Communicated with young people, presented available programs, and developed sales and persuasion skills.",
    color: "blue",
  },
  {
    id: 3,
    image: eraasoft,
    type: "Training",
    title: "Front-End Development",
    company: "Eraa Soft",
    date: "2026",
    description:
      "Gained practical experience in modern web development, working with HTML, CSS, JavaScript, and React to build responsive and interactive web interfaces.",
    color: "violet",
  },
  {
    id: 4,
    image: nti,
    type: "Training",
    title: "Data Analysis",
    company: "NTI",
    date: "2025",
    description:
      "Developed practical data analysis skills using Excel, SQL, and Power BI. Worked on data cleaning, visualization, and creating interactive dashboards.",
    color: "green",
  },
  {
    id: 5,
    image: commerce,
    type: "Education",
    title: "Bachelor of Commerce – BIS",
    company: "Tanta University",
    date: "2022 – 2026",
    description:
      "Studied Business Information Systems, combining business fundamentals with information technology. Gained knowledge in business processes, databases, systems analysis, and data management. Graduated with a Very Good overall grade.",
    color: "blue",
  },
];

export default function Experience() { 
  return (
    <section id="experience"
      style={{ backgroundImage: `url(${background})` }}
   
      className="relative overflow-hidden py-5 px-6 bg-[#171C24] text-white bg-cover bg-center bg-no-repeat bg-fixed"
    >
      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-violet-600/10 blur-[120px] rounded-full" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 mb-5">
            <span>✦</span>
            <span className="text-sm">My Journey</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            My professional journey, hands-on experience, and continuous
            development across different fields.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full mx-auto mt-7" />
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {experiences.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col sm:flex-row gap-5 p-6 rounded-3xl
              bg-white/[0.03] border border-violet-500/20
              shadow-[inset_0_0_25px_rgba(139,92,246,0.05)]
              hover:border-violet-500/50
              hover:bg-white/[0.05]
              hover:shadow-[inset_0_0_35px_rgba(139,92,246,0.12)]
              transition-all duration-500 hover:-translate-y-1"
            >
              {/* Icon */}
              <div
                className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl
                bg-gradient-to-br from-violet-500/20 to-blue-500/10
                border border-violet-500/20 flex items-center justify-center
                text-5xl group-hover:scale-105 transition-transform duration-300"
              >
                <img
  src={item.image}
  alt={item.company}
  className="w-full h-full object-contain p-4"
/>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span
                    className="text-xs font-semibold tracking-wide px-3 py-1.5 rounded-full
                    bg-violet-500/10 text-violet-300 border border-violet-500/20"
                  >
                    {item.type}
                  </span>

                  <span className="text-sm text-gray-400">{item.date}</span>
                </div>

                <h3
                  className="text-xl md:text-2xl font-bold mb-2
                  group-hover:text-violet-300 transition-colors"
                >
                  {item.title}
                </h3>

                <h4 className="text-violet-400 font-semibold mb-3">
                  {item.company}
                </h4>

                <p className="text-gray-400 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
