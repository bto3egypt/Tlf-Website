"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Admins() {
  return (
    <section className="admins" id="admins" dir="rtl">
      <h2 className="title font-bold">الامناء</h2>

      <div className="testimonial">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          spaceBetween={24}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mySwiper"
        >
          <SwiperSlide className="slide">
            <Image
              src="/assets/Wassem.jpg"
              alt="Wassem"
              width={300}
              height={300}
              className="image"
            />
            <div className="details">
              <span className="name">وسيم سعيد</span>
              <span className="job">الامين المساعد</span>
              <p>
                كلية طب اسنان
                <br />
                جامعة حلوان
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="slide">
            <Image
              src="/assets/Manss.jpg"
              alt="Manss"
              width={300}
              height={300}
              className="image"
            />
            <div className="details">
              <span className="name">امونيوس مراد</span>
              <span className="job">امين الاسرة</span>
              <p>
                مودرن اكاديمي
                <br />
                قسم نظم و معلومات
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide className="slide">
            <Image
              src="/assets/Baty.jpg"
              alt="Baty"
              width={300}
              height={300}
              className="image"
            />
            <div className="details">
              <span className="name">بياترس بنيامين</span>
              <span className="job">الامينة المساعدة</span>
              <p>
                كلية هندسة جامعة القاهرة
                <br />
                قسم نظم و حيوية طبية
              </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
