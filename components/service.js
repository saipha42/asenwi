import React from 'react'
import Image from 'next/image';
import SectionHeading from './sectionHeading';

const SERVICE_DESCRIPTION = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, impedit rem, doloremque autem quibusdam blanditiis harum alias hic accusantium maxime atque ratione magni repellat?";

const services = [
  {icon: 'fas fa-paper-plane', title: 'Marketing', image: '/images/services/service-1.png', alt: 'marketing', reversed: false, picClassName: 'services_pic position-relative'},
  {icon: 'fas fa-code', title: 'Web Development', image: '/images/services/service-2.png', alt: 'Web Development', reversed: true, picClassName: 'services_pic'},
  {icon: 'fas fa-cloud-arrow-up', title: 'Cloud Hosting', image: '/images/services/service-3.png', alt: 'Cloud Hosting', reversed: false, picClassName: 'services_pic'},
];

function Service() {
  return (
    <section className="services" id='section-service'>
  <div className="container">
    <SectionHeading title="Our Services" titleClassName="display-3 fw-bold mb-3" />
 
{/* 
  <!-- Content --> */}
 
    <div className="row pt-2 mt-1 mb-1">
      <div className="col-md-6 border-right">
        <div className="bg-white p-3">
          <h2 className="fw-bold text-capitalize text-center">
            Our Services Range From Initial Design To Deployment Anywhere Anytime
          </h2>
        </div>
      </div>
      <div className="col-md-6">
        <div className="bg-white p-3">
          <p className="fw-light">
            Lorem ipsum dolor sit amet consectetur architecto magni, dicta maxime laborum temporibus dolorem esse doloremque illo quas nisi enim molestias. Tempore ducimus molestiae in dolore enim.
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* <!-- Start of services content --> */}
  <div className="container">
    {
      services.map((service)=>(
        <div className="row" key={service.title}>
          <div className={`col-lg-6 col-md-6 col-sm-12 col-xs-12 services mt-4${service.reversed ? ' order-md-last' : ''}`}>
            <div className="services_content">
              <div className={`icon ${service.icon}`}></div>
              <h3 className="display-3--title mt-1">{service.title}</h3>
              <p className="lh-lg">
                {SERVICE_DESCRIPTION}
              </p>
              <button className="rounded-pill learn-btn border-primary">
                Learn more <span><i className="fas fa-arrow-right"></i></span>
              </button>
            </div>
          </div>
          <div className={`col-lg-6 col-md-6 col-sm-12 col-xs-12 services mt-4 ${service.reversed ? 'text-start' : 'text-end'} services_pic-container`}>
            <div className={service.picClassName}>
              <Image src={service.image} alt={service.alt} width={500} height={500} className="img-fluid"/>
            </div>
          </div>
        </div>
      ))
    }
  </div>
</section>
  )
}

export default Service