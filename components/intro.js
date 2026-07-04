import Image from 'next/image'
import React from 'react'
import  IntroImage from 'public/images/arts/intro.svg';
import WaveDivider, {WAVE_INTRO} from './waveDivider';


function Intro() {
    
  return (
<section className="intro-section" id='section-home'>
  
  <div className="container">
    <div className="row align-items-center text-white">
      <div className="col-md-6 intros">
        <h1 className="display-2">
          <span className="display-2--intro">Welcome to Asenwi</span>
          <span className="display-2--desc lh-base">
          Lorem ipsum dolor sit amet consectetur architecto magni, dicta maxime laborum temporibus dolorem 
          </span>
        </h1>
        <button type="button"  className="rounded-pill call-btn">Get in touch
          <span><i className="fas fa-arrow-right"></i></span>
        </button>
      </div>

  
      <div className="col-md-6 intros text-end">
        <div className="video-box">
          <Image src={IntroImage}  className="img-fluid" alt="Art svg" />
        </div>
      </div>
    </div>
  </div>

  <WaveDivider d={WAVE_INTRO} fill="white" />
</section>
)
}

export default Intro