import Image from "next/image";

export default function About() {
  return (
    <section className="about" id="about" dir="rtl">
      <div className="max-width">
        <h2 className="title font-bold">عن الاسرة</h2>
        <div className="about-content">
          <div className="column left">
            <div className="father">
              <Image
                src="/assets/Abona-Bavly.jpg"
                alt="Abona Bavly"
                className="img"
                width={500}
                height={500}
              />
              <h2 className="abona font-semibold">القس باڤلي انور</h2>
              <h3 className="masool">المسئول عن خدمة الشباب بالأقصر</h3>
            </div>
            <div className="father">
              <Image
                src="/assets/Abona-Bemen.jpg"
                alt="Abona Bemen"
                className="img"
                width={500}
                height={500}
              />
              <h2 className="abona font-semibold">القس بيمن فايق</h2>
              <h3 className="masool">المسئول عن الاسرة</h3>
            </div>
          </div>
          <div className="column right" dir="rtl">
            <p dir="rtl">
              احنا اسرة القاهرة, احنا عبارة عن الشباب اللى من الاقصر و بيدرس او
              مقيم فى القاهرة او الجيزة او الاسكندرية او المنيا او بنى سويف او
              سيناء او الاسماعيلية او السويس او بره مصر, بنتجمع و بنصلى قداسات
              مع بعض و بنعمل ايام روحيه و مؤتمرات و رحلات و بنعمل يوم للجدد
              لاستقبال الشباب الجديد سواء كان محول او داخل كليه لسه جديد و بنعمل
              برده حفلة خريجين للشباب اللى بيتخرج و بنشارك فى دورى الايبارشيات
              التابعه لايبارشيه اكتوبر و بداية الاسرة كانت سنة 2004 و اول اباء
              كهنه مسكو الاسرة كانو ابونا بيشوي و ابونا مرقس والأب الكاهن اللي
              ماسك الاسرة حاليا هو ابونا بيمن فايق و لجان الاسرة هتلاقيها{" "}
              <a href="#legan" className="here">
                هنا
              </a>{" "}
              و الأمناء الحاليين هتلاقيهم{" "}
              <a href="#admins" className="here">
                هنا
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
