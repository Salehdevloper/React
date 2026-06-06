import "./Skills.css";

import {
 FaHtml5,
 FaCss3Alt,
 FaJs,
 FaReact
} from "react-icons/fa";

import {
 SiTypescript,
 SiTailwindcss
} from "react-icons/si";

const skills = [

 {
  icon:<FaHtml5 />,
  title:"HTML",
  percent:"100%"
 },

 {
  icon:<FaCss3Alt />,
  title:"CSS",
  percent:"95%"
 },

 {
  icon:<FaJs />,
  title:"JavaScript",
  percent:"90%"
 },

 {
  icon:<FaReact />,
  title:"React",
  percent:"85%"
 },

 {
  icon:<SiTypescript />,
  title:"TypeScript",
  percent:"70%"
 },

 {
  icon:<SiTailwindcss />,
  title:"Tailwind",
  percent:"95%"
 }

];

function Skills() {

  return (
    <section
      id="skills"
      className="skills"
    >
          <div className="section-title">

  <h1 className="bg-title">SKILL</h1>

</div>
      <div className="skills-grid">

        {
          skills.map((skill,index)=>(

            <div
              key={index}
              className="skill-card"
            >

              <div className="skill-top">

                {skill.icon}

                <span>
                  {skill.title}
                </span>

                <span>
                  {skill.percent}
                </span>

              </div>

              <div className="progress">

                <div
                  className="progress-fill"
                  style={{
                    width:skill.percent
                  }}
                />

              </div>

            </div>

          ))
        }

      </div>

    </section>
  );
}

export default Skills;