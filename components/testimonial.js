import React,{ useState, useEffect} from 'react'
import Image from 'next/image';
import Dycar from './dyanmic-import'
import WaveDivider, {WAVE_TOP, WAVE_BOTTOM} from './waveDivider'

function Testimonial({testimos}) {
  testimos= JSON.parse(testimos)
  return (
    <section className="testimonials " id='section-testimonial'>
     
        
  <WaveDivider d={WAVE_TOP} />
  <div className="container">
    <div className="row text-center text-white">
      <h1 className="fw-bold">Reviews & feedback</h1>
      <hr style={{width:100,height:3}} className="mx-auto  bg-dark"/>
      <p className="lead pt-1">what our clients are saying</p>
    </div>
  </div>
  {/* <!-- Start of carousel --> */}
  <div className="container">
    <div className="row align-items-center text-center">
      <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="false">
        
        <div className="carousel-inner">
            {
             testimos.map((testimonial,index)=>{
                    return(
                        <div className={`carousel-item ${index == 0 ? 'active' : ''}`}  key={index+testimonial.position}>
                        <div className="testimonials__card">
                          <p className="lh-lg">
                            <i className="fa-solid fa-quote-left"></i>
                            {testimonial.review}
                            <i className="fa-solid fa-quote-right"></i>
                            <span className="ratings">
                              <i className="fas fa-star"></i>
                              <i className="fas fa-star"></i>
                              <i className="fas fa-star"></i>
                              <i className="fas fa-star"></i>
                            </span>
                          </p>
                        </div>
                        {/* <!-- Client picture --> */}
                        <div className="testimonials__picture">
                          <Image src={`/images/testimonials/client-${index+1}.jpg`} alt="client picture" className="testimonials__picture--client rounded-circle img-fluid" width={500}  height={500}/>
                        </div>
                        {/* <!-- Client  name --> */}
                        <div className="testimonials__name">
                          <h3>{testimonial.name}</h3>
                          <p className="lead fw-light">{testimonial.position}</p>
                        </div>
                    </div>
                    )
                })
            }
      </div>
      <Dycar/>
    <button type="button" className="btn btn-outline-light fas fa-arrow-left mx-1"  data-bs-target="#carouselExampleCaptions" data-bs-slide="prev"></button>
    <button type="button" className="btn btn-outline-light fas fa-arrow-right mx-1"  data-bs-target="#carouselExampleCaptions" data-bs-slide="next"></button>
      </div>
    </div>
  </div>
  
  <WaveDivider d={WAVE_BOTTOM} />
</section>
  )
}

export default Testimonial