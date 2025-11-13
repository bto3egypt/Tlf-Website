import Image from "next/image";
// import Link from "next/link";
// import { Phone, MessageCircle } from "lucide-react";

export default function HomeSection() {
  return (
    <section className="home" id="home" dir="rtl">
      <div className="max-width">
        <div className="container">
          <div className="column left">
            <Image
              src="/assets/family-photo.jpg"
              className="img"
              alt="family-photo"
              width={1280}
              height={500}
            />
          </div>
          <div className="column right" dir="rtl">
            <h2 className="osra font-bold">Theban Legion Family</h2>
            <h2 className="osra font-bold">اسرة الكتيبة الطيبية</h2>
            <p dir="rtl">
              احنا اسرة الكتيبة الطيبية بالقاهرة
              <br />
              احنا ابناء ايبارشية الاقصر الي متواجدين جوة القاهرة
              <br />
              واسرتنا هي فرع من خدمة الشباب المركزية في الاقصر تحت اشراف القس
              باڤلي انور
            </p>
            <div className="links">
              <a href="https://www.facebook.com/groups/Tebagroupsons">
                جروب الفيسبوك
              </a>
              <a href="https://chat.whatsapp.com/E8Bo657nGOjEE2I4BlN1lk">
                جروب الواتساب
              </a>
              <a href="/dawry/">دوري الابطال</a>
            </div>
          </div>
          <div className="quote" dir="rtl">
            {`
            "هُوَذَا مَا أَحْسَنَ وَمَا أَجْمَلَ أَنْ يَسْكُنَ الإِخْوَةُ
            مَعًا!"`}
            <br />
            {`(مز 133: 1)`}
          </div>
        </div>
      </div>
    </section>
  );
}
