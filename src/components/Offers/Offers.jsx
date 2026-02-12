import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

import img1 from "../../assets/swiperImage1.png";
import img2 from "../../assets/swiperImage2.png";
import img3 from "../../assets/swiperImage3.png";

const Offers = () => {
  return (
    <section className="section offers-section">
      <div className="container">
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={3}
          breakpoints={{
            768: { slidesPerView: 2 },
            480: { slidesPerView: 1 },
          }}
        >
          <SwiperSlide>
            <img src={img1} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img2} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img3} alt="" />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Offers;
