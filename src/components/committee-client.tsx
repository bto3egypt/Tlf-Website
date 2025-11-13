/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import "@/styles/style.css";

export default function CommitteeClient({ committee }: { committee: any }) {
  return (
    <>
      <section className="about" id="about" dir="rtl">
        <div className="max-width">
          <h2 className="title">عن اللجنة</h2>
          <div className="about-content">
            <p
              dir="rtl"
              dangerouslySetInnerHTML={{ __html: committee.about ?? "" }}
            />
            <Link href={`${committee.group}`} className="group">
              جروب اللجنة
            </Link>
          </div>
        </div>
      </section>
      <section className="admins" id="admins" dir="rtl">
        <h2 className="title">امناء اللجنة</h2>
        <div className="wrapper">
          <div
            style={{ position: "absolute", left: -22, top: "50%", zIndex: 2 }}
          ></div>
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
            className="carousel"
          >
            {committee.admins.map((admin: any, idx: number) => (
              <SwiperSlide key={idx}>
                <li className="card">
                  <div className="img">
                    <Image
                      src={`/legan/assets/${admin.img}`}
                      alt={admin.img}
                      className="img"
                      draggable="false"
                      width={500}
                      height={500}
                    />
                  </div>
                  <h2>{admin.name}</h2>
                  <span>{admin.role}</span>
                </li>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
