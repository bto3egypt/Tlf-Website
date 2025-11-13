"use client";

import { newsData, NewsItem } from "@/lib/news-data";

export default function News() {
  return (
    <section className="news" id="news" dir="rtl">
      <div className="max-width">
        <h2 className="title font-bold">آخر الاخبار</h2>
        <div className="news-content">
          <div className="news-list">
            {newsData.length === 0 ? (
              <h1 className="no-news">لا توجد أخبار حالياً</h1>
            ) : (
              newsData.map((item: NewsItem) => (
                <a key={item.id} href={item.link} className="news-card">
                  <div className="card-header">
                    <span className="category">{item.category}</span>
                    <span className="date">{item.date}</span>
                  </div>
                  <p className="news-text">{item.text}</p>
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
