import "./MedicalSpecialist.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import SpecialistCard from "./SpecialistCard";

import doc1 from "../../assets/doc1.png";
import doc2 from "../../assets/doc2.png";
import doc3 from "../../assets/doc3.png";

const MedicalSpecialist = () => {
  const doctors = [
    { image: doc1, name: "Dr. Ahmad Khan", field: "Neurologist" },
    { image: doc2, name: "Dr. Heena Sachdeva", field: "Orthopadics" },
    { image: doc3, name: "Dr. Ankur Sharma", field: "Medicine" },
    { image: doc1, name: "Dr. Tony Hull", field: "Cardiology" },
  ];

  return (
    <section className="section specialist-section">
      <div className="container">
        <h2 className="specialist-heading">Our Medical Specialist</h2>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={3}
          breakpoints={{
            0: { slidesPerView: 1 },   
            480: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
    }}
    >
          {doctors.map((doc, index) => (
            <SwiperSlide key={index}>
              <SpecialistCard
                image={doc.image}
                name={doc.name}
                field={doc.field}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MedicalSpecialist;
