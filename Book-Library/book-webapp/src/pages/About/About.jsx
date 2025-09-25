import React from 'react'
import './About.css';
import About_Img from '../../Images/about-img.jpg';

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='about-title'> 
          <h1 className='text-center'> About Us </h1>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src={About_Img} alt="About Section Image" />
          </div>

          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'> About BookHub </h2>
            <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Id facere in possimus provident magnam tempore nemo corporis error ab unde sint voluptatibus enim consequuntur accusamus recusandae culpa, asperiores veritatis esse dolore quidem earum! Fugiat doloribus saepe, earum facilis alias cum nesciunt maxime dicta harum architecto voluptates ipsum, iusto molestiae id tempore tempora, molestias pariatur repudiandae repellendus reprehenderit assumenda consectetur soluta? </p>
            <p> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vitae rerum architecto laudantium at repellat dolor tenetur iusto sunt veniam earum vero assumenda blanditiis amet officia excepturi, soluta placeat quod sint a itaque reprehenderit. Ab expedita voluptatem consequuntur deleniti earum quam!</p>
          </div>
        </div>
      </div>
    </section>
  )
}
export default About;