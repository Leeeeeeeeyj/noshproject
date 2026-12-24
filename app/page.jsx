"use client";

import { useEffect, useState } from "react";
import { locales, translate } from "./i18n";
import Leaflet from "./leaflet";
import Market from "./market";
import MarketSound from "./market-sound";
import WaterTouch from "./water-touch";
import FogGlass from "./fog-glass";
import Catalog from "./catalog";
import Chapters from "./chapters";
import Campaign from "./campaign";

export default function Home() {
  const [locale, setLocale] = useState("ko");
  const t = translate(locale);
  useEffect(() => {
    const url = new URL(window.location.href);
    const saved = url.searchParams.get("lang") || localStorage.getItem("ojimae-language");
    if (Object.hasOwn(locales, saved)) setLocale(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  function selectLocale(event) {
    const value = event.target.value;
    setLocale(value);
    localStorage.setItem("ojimae-language", value);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", value);
    window.history.replaceState(window.history.state, "", url);
  }
  return (
    <>
      <Chapters t={t} />
      <MarketSound locale={locale} />
      <FogGlass />
      <WaterTouch />
      <main>
        <Market locale={locale}>
          <header className="shell market-header flex items-center justify-between">
            <a href="#intro" className="market-brand"><img src="/image/nosh-mark-transparent.png" alt={t("노쉬프로젝트")} width="242" height="52" /></a>
            <div className="flex flex-wrap justify-end gap-2">
              <span className="market-language"><select aria-label={t("언어 선택")} className="locale-select" value={locale} onChange={selectLocale}>
                {Object.entries(locales).map(([code, name]) => <option key={code} lang={code} value={code}>{name}</option>)}
              </select></span>
              <a className="outline-button" href="https://noshproject.kr/">{t("공식몰")} ↗</a>
            </div>
          </header>
        </Market>

        <Campaign t={t} />

        <section id="feature" className="feature">
          <div className="shell feature-grid">
            <div className="feature-copy">
              <p className="eyebrow">{t("김스낵 8입 선물세트")}</p>
              <h2 className="section-title">{t("여섯 가지 맛,")}<br />{t("한 상자에.")}</h2>
              <p className="mt-5 max-w-sm leading-7">{t("현미, 땅콩, 매운맛, 초코, 오곡, 불땅콩. 골라 먹는 재미를 선물하세요.")}</p>
              <a className="button" href="https://noshproject.kr/product/detail.html?product_no=22">{t("선물세트 보기")} ↗</a>
            </div>
            <figure className="feature-photo"><img src="/image/dongbaek-gim-gift.jpg" alt={t("자갈치오지매 김스낵 선물 상자와 여섯 가지 맛의 제품 패키지")} loading="lazy" /></figure>
          </div>
        </section>

        <section id="products" className="market-products">
          <div className="shell section">
          <div className="mb-7">
            <p className="eyebrow">{t("김스낵 낱봉")}</p>
            <h2 className="section-title">{t("자갈치 간식 모음")}</h2>
            <p className="mt-3">{t("맛을 골라 한 봉씩 장바구니에 담아보세요.")}</p>
          </div>
          <Catalog t={t} locale={locale} />
          <p className="mt-8 text-sm">{t("현재 가격과 구매 가능 여부는 각 판매처에서 확인할 수 있습니다.")}</p>
          </div>
        </section>

        <Leaflet locale={locale} />

        <section id="story" className="story">
          <div className="shell section grid items-center gap-8 md:grid-cols-2">
            <div><img className="story-ip" src="/image/ojimae-ip-transparent.webp" alt={t("자갈치오지매")} loading="lazy" /><p className="eyebrow">{t("OUR STORY")}</p><h2 className="section-title">{t("자갈치시장에서")}<br />{t("시작한 이야기.")}</h2></div>
            <div><p className="max-w-md text-lg leading-8">{t("노쉬프로젝트는 부산 자갈치시장의 건어물과 김을 일상에서 즐기는 간식으로 선보입니다. 자갈치오지매 캐릭터에는 시장 상인들의 이야기가 담겨 있습니다.")}</p><a className="mt-6 inline-block border-b pb-1 font-bold" href="https://noshproject.kr/about.html">{t("브랜드 소개 보기")} ↗</a></div>
          </div>
        </section>
      </main>
      <footer className="shell flex flex-wrap justify-between gap-4 py-8 text-sm"><span className="font-extrabold">{"NOSHPROJECT · " + t("자갈치오지매")}</span><a href="#intro">{t("맨 위로")} ↑</a></footer>
    </>
  );
}
