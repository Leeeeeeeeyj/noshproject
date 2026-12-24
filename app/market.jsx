import { useEffect, useRef } from "react";
import useMarketDialogue from "./use-market-dialogue";

const dialogue = [
  {
    ko: "반갑심더! 저는 자갈치시장에서 해산물을 팔아요. 오늘은 우리 부산 바다를 한입에 맛볼 수 있는 김스낵을 소개할게예.",
    tr: "Hoş geldiniz! Jagalchi Pazarı’nda deniz ürünleri satıyorum. Bugün size Busan denizinin tadını bir lokmada sunan yosun atıştırmalığımızı tanıtacağım.",
    en: "Welcome! I sell seafood at Jagalchi Market. Today I’d like to share a seaweed snack that brings you a bite of Busan.",
    ar: "أهلًا بكم! أبيع المأكولات البحرية في سوق جاغالتشي. سأعرّفكم اليوم على رقائق أعشاب بحرية تحمل مذاق بوسان في لقمة.",
  },
  {
    ko: "메르하바! 장 보다가 한입 먹고 싶은데, 바삭하면서도 가볍게 즐길 수 있나요?",
    tr: "Merhaba! Alışverişe ara verip bir lokma tatmak istiyorum. Hem çıtır hem de hafif bir atıştırmalık mı?",
    en: "Merhaba! I’d love a bite while I’m out shopping. Is it both crispy and light?",
    ar: "مرحبًا! أود تذوق لقمة أثناء التسوّق. هل هي مقرمشة وخفيفة؟",
  },
  {
    ko: "그럼예. 튀기지 않고 구웠고, 현미맛은 한 봉지 20g에 73 kcal예요. 손에 잘 묻지 않아 장 보면서도 간편하게 즐길 수 있지예.",
    tr: "Tabii! Kızartmadan fırınlıyoruz. Esmer pirinçli çeşidin 20 gramlık paketi 73 kcal. Ele kolayca bulaşmadığı için alışveriş sırasında da rahatça yiyebilirsiniz.",
    en: "Of course! It’s baked, and the brown rice flavour has 73 kcal per 20 g pack. It’s easy to snack on while you shop, with little mess on your hands.",
    ar: "طبعًا! تُخبز الرقائق، وتحتوي عبوة نكهة الأرز البني بوزن 20 غرامًا على 73 سعرة حرارية. ويمكن تناولها بسهولة أثناء التسوق من دون أن تترك أثرًا يُذكر على اليدين.",
  },
  {
    ko: "그럼 현미맛부터 하나 주세요! 다음엔 다른 맛도 골라볼게요.",
    tr: "O zaman önce esmer pirinçliden bir paket alayım! Bir dahaki sefere başka tatları da denerim.",
    en: "I’ll start with a pack of brown rice, then! Next time I’ll try another flavour.",
    ar: "سآخذ عبوة بنكهة الأرز البني أولًا! وفي المرة المقبلة سأجرّب نكهة أخرى.",
  },
];

const voiceLabels = {
  ko: ["대사 듣기", "대사 정지", "대사를 재생할 수 없습니다."],
  tr: ["Repliği dinle", "Repliği durdur", "Replik oynatılamadı."],
  en: ["Listen to dialogue", "Stop dialogue", "Dialogue could not play."],
  ar: ["استمع إلى الحوار", "أوقف الحوار", "تعذّر تشغيل الحوار."],
};

const speakers = {
  ko: ["자갈치 상인", "튀르키예 테이제"],
  tr: ["Jagalchi esnafı", "Türkiyeli teyze"],
  en: ["Jagalchi vendor", "Turkish teyze"],
  ar: ["بائعة جاغالتشي", "الخالة التركية"],
};

const labels = {
  ko: ["부산 자갈치시장","바다에서 온 한입","시장에서 시작된 이야기 · 연출 장면","김스낵 만나보기","말풍선 속 김스낵의 특징"],
  tr: ["Busan · Jagalchi Pazarı","Denizden bir lokma","Pazarda başlayan hikâye · canlandırma","Yosun atıştırmalığını keşfet","Yosun atıştırmalığının özellikleri"],
  en: ["Busan · Jagalchi Market","A bite from the sea","A market story · dramatization","Discover the seaweed snacks","What makes the snack special"],
  ar: ["بوسان · سوق جاغالتشي","لقمة من البحر","حكاية من السوق · مشهد تمثيلي","اكتشف رقائق الأعشاب البحرية","مزايا رقائق الأعشاب البحرية"],
};

const benefits = [
  ["✳","웰니스 · 튀기지 않고 구운 김","Fırınlanmış, kızartılmamış yosun","Baked seaweed","أعشاب بحرية مخبوزة"],
  ["◉","현미맛 20g · 73 kcal","Esmer pirinçli 20 g · 73 kcal","Brown rice flavour · 73 kcal per 20 g","نكهة الأرز البني · 73 سعرة لكل 20 غرامًا"],
  ["✦","손에 잘 묻지 않는 한입","Ele kolayca bulaşmaz","An easy, low-mess bite","لقمة سهلة لا تترك أثرًا يُذكر على اليدين"],
];

export default function Market({ locale, children }) {
  const [place, title, caption, cta, benefitLabel] = labels[locale];
  const story = useRef(null);
  const voice = useMarketDialogue(story);
  const [listen, stopVoice, voiceError] = voiceLabels[locale];

  useEffect(() => {
    const section = story.current;
    let frame;
    const beats = section.querySelectorAll(".market-beat");
    function update() {
      const scroll = -section.getBoundingClientRect().top;
      const first = beats[0];
      const last = beats[3];
      section.dataset.meeting = String(scroll > first.offsetTop + first.offsetHeight * 0.68);
      section.dataset.linked = String(scroll > last.offsetTop - window.innerHeight * 0.54);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section id="intro" className="market-story" data-meeting="false" data-linked="false" ref={story}>
      <div className="market-backdrop" aria-hidden="true">
        <div className="market-cast">
          <div className="market-solo"><img src="/image/market-vendor-front.webp" alt="" fetchPriority="high" /></div>
          <div className="market-walker market-walker-vendor">
            <img className="market-step-one" src="/image/market-vendor.webp" alt="" fetchPriority="high" />
            <img className="market-step-two" src="/image/market-vendor-step.webp" alt="" loading="eager" />
          </div>
          <div className="market-walker market-walker-teyze">
            <img className="market-step-one" src="/image/market-teyze.webp" alt="" fetchPriority="high" />
            <img className="market-step-two" src="/image/market-teyze-step.webp" alt="" loading="eager" />
          </div>
          <div className="market-linked">
            <img className="market-linked-first" src="/image/market-arm-in-arm.webp" alt="" loading="eager" />
            <img className="market-linked-next" src="/image/market-arm-in-arm-step.webp" alt="" loading="eager" />
          </div>
        </div>
      </div>
      {children}
      <audio {...voice.audio} />
      <div className="market-dialogue shell">
        {dialogue.map((line, index) => (
          <article id={"market-beat-" + index} className="market-beat" data-speaker={index % 2 ? "teyze" : "vendor"} key={line.ko}>
            {index === 0 && <div className="market-title"><p className="eyebrow">{place}</p><h1>{title}</h1><p>{caption}</p></div>}
            <div className="market-bubble">
              <p className="market-speaker">{speakers[locale][index % 2]}</p>
              <p lang={locale}>{line[locale]}</p>
              <button type="button" className="market-voice-button" aria-pressed={voice.playing === index} onClick={() => voice.toggle(index)}>
                <span aria-hidden="true">{voice.playing === index ? "■" : "▶"}</span> {voice.playing === index ? stopVoice : listen}
              </button>
              {voice.failed === index && <small role="status" className="block">{voiceError}</small>}
            </div>
            {index === 0 && <a className="market-next" href="#market-beat-1">
              {{ ko: "대화 이어보기", tr: "Sohbete devam et", en: "Continue the conversation", ar: "تابع الحوار" }[locale]} ↓
            </a>}
            {index === 2 && (
              <ul aria-label={benefitLabel} className="market-benefits">
                {benefits.map(([mark, ko, tr, en, ar], i) => (
                  <li key={ko} style={{ "--benefit-delay": (i * 110) + "ms" }}>
                    <span aria-hidden="true">{mark}</span>
                    <strong lang={locale}>{{ ko, tr, en, ar }[locale]}</strong>
                  </li>
                ))}
              </ul>
            )}
            {index === dialogue.length - 1 && <a className="button market-cta" href="#campaign">{cta} <span aria-hidden="true">↓</span></a>}
          </article>
        ))}
      </div>
    </section>
  );
}
