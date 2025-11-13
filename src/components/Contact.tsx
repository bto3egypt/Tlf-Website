"use client";

export default function Contact() {
  return (
    <section className="contact" id="contact" dir="rtl">
      <div className="max-width">
        <h2 className="title font-bold">اتكلم معانا</h2>
        <div className="contact-content">
          <div className="column">
            <div className="text">اقترح أو قول رأيك</div>
            <p>
              تقدر تبعتلنا اي اقتراح او رأيك دلوقتي و في امان و سرية تامة 🤫 و
              لو مش عايز تكتب اسمك متكتبهوش يا صديقي 😊❤
            </p>

            <div className="text">اكتب رسالتك هنا يا صديقي</div>
            <form
              action="https://formspree.io/f/mqakazqj"
              method="POST"
              className="contact-form"
            >
              <div className="fields">
                <div className="field name">
                  <input
                    type="text"
                    placeholder="اسمك"
                    id="name"
                    name="name"
                    dir="auto"
                  />
                </div>
              </div>

              <div className="field">
                <input
                  type="text"
                  placeholder="رقم تليفونك"
                  id="phone"
                  name="phone"
                  dir="auto"
                />
              </div>

              <div className="field textarea">
                <textarea
                  placeholder="رسالتك"
                  id="message"
                  cols={30}
                  rows={10}
                  name="message"
                  dir="auto"
                  required
                ></textarea>
              </div>

              <div className="button">
                <button type="submit">ابعت الرسالة</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
