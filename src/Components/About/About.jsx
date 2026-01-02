import React from 'react'
import './About.css'
// import theme_pattern from '../../assets/theme_pattern.svg'
import aboutProfile from '../../assets/aboutProfile.jpg'

const About = () => {
  return (
    <div className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src="" alt="" />
        </div>
       <div className="about-sections">
        <div className='about-left'>
            <img src={aboutProfile} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>Iam an experienced Frontend Developer with over a </p>
                <p>My passion for frontend development is not only</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
                 <div className="about-skill"><p>React JS</p><hr style={{width:"50%"}} /></div>
                  <div className="about-skill"><p>JavaScript</p><hr style={{width:"50%"}} /></div>
                   <div className="about-skill"><p>Laravel</p><hr style={{width:"50%"}} /></div>
            </div>
        </div>
       </div>
       <div className="about-achievements">
        <div className="about-achievement">
            <h1>10=</h1>
            <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>90+</h1>
            <p>PROJECTS COMPLETED</p>
       </div>
       <hr />
       <div className="about-achievement">
            <h1>15+</h1>
            <p>HAPPY CLIENTS</p>
            <div/>
    </div>
    </div>
    </div>
  )
}

export default About