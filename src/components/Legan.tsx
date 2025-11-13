"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { committees } from "@/lib/committees-data";
import Link from "next/link";

export default function Legan() {
  return (
    <section className="legan" id="legan">
      <div className="max-width">
        <h2 className="title font-bold">اللجان</h2>

        <Swiper
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={20}
          slidesPerView={3}
          className="carousel"
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {committees.map((c, i) => (
            <SwiperSlide key={i}>
              <Link href={`/legan/${c.id}`}>
                <div className={`card ${c.className}`}>
                  <div className="box">
                    <Image
                      src={c.img}
                      alt={c.alt}
                      width={300}
                      height={200}
                      className="img"
                    />
                    <h3 className="text font-semibold">{c.title}</h3>
                    <p>{c.desc}</p>
                    <br />
                    <h3 className="dos">دوس هنا علشان تعرف معلومات اللجنة</h3>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
