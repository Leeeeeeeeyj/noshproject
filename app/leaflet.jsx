import { translate } from "./i18n";
import LeafletFold from "./leaflet-fold";

const copy = {
  ko: ["부산에서 튀르키예로", "노쉬프로젝트는 간식을 뜻하는 ‘Nosh’와 ‘Project’를 합친 이름입니다. 부산의 원재료와 자갈치시장 상인 다섯 명의 이야기를 바탕으로 김스낵을 선보입니다.", "리플렛에 소개된 김스낵 5종", ["매운맛","초코","불땅콩","땅콩","현미"], "리플렛의 제품·유통 안내", "리플렛은 튀기지 않고 구운 김스낵이라고 소개하며 할랄, FSSC 22000, HACCP 및 비건 표기를 싣고 있습니다. 비건 안내에서 초코맛은 제외됩니다.", "리플렛에 기재된 국내 유통 채널은 현대백화점, 롯데면세점, 토요코인입니다. 창업 이후 매출 43배, 2025년 연간 매출 증가율 96%, 2028년 10개국 수출 목표를 제시합니다."],
  en: ["From Busan to Türkiye", "NOSHPROJECT combines “nosh”, meaning a light snack, with “project”. Its seaweed snacks draw on ingredients from Busan and the stories of five vendors from Jagalchi Market.", "Five seaweed flavours in the brochure", ["Spicy","Chocolate","Hot peanut","Peanut","Brown rice"], "Product and distribution notes from the brochure", "The brochure describes the snacks as baked and displays Halal, FSSC 22000, HACCP and vegan markings. Its vegan note excludes the chocolate flavour.", "The brochure lists Hyundai Department Store, Lotte Duty Free and Toyoko Inn as Korean distribution channels. It reports 43× revenue growth since founding, 96% annual revenue growth in 2025 and a target of exporting to 10 countries by 2028."],
  tr: ["Busan’dan Türkiye’ye", "NOSHPROJECT, hafif atıştırmalık anlamındaki “nosh” ile “project” kelimelerini birleştirir. Deniz yosunu atıştırmalıkları Busan’ın malzemelerinden ve Jagalchi Pazarı’ndaki beş esnafın hikâyesinden ilham alır.", "Broşürdeki beş deniz yosunu çeşidi", ["Acılı","Çikolatalı","Acılı yer fıstıklı","Yer fıstıklı","Esmer pirinçli"], "Broşürdeki ürün ve dağıtım bilgileri", "Broşür, atıştırmalıkların kızartılmadan fırınlandığını belirtir ve Helal, FSSC 22000, HACCP ve vegan işaretlerini gösterir. Çikolatalı çeşit vegan açıklamasının dışındadır.", "Broşürde Hyundai, Lotte Duty Free ve Toyoko Inn Kore’deki dağıtım kanalları olarak yer alır. Kuruluştan bu yana 43 kat ciro büyümesi, 2025’te %96 yıllık ciro artışı ve 2028’e kadar 10 ülkeye ihracat hedefi belirtilir."],
  ar: ["من بوسان إلى تركيا", "يجمع اسم نوش بروجكت بين كلمة «نوش» التي تعني وجبة خفيفة وكلمة «مشروع». وتستلهم رقائق الأعشاب البحرية مكوّناتها من بوسان وشخصياتها من قصص خمسة باعة في سوق جاغالتشي.", "خمس نكهات في الكتيّب", ["حار","شوكولاتة","فول سوداني حار","فول سوداني","أرز بني"], "معلومات المنتج والتوزيع بحسب الكتيّب", "يذكر الكتيّب أن الرقائق مخبوزة ويعرض علامات حلال وFSSC 22000 وHACCP ونباتي. وتستثني الملاحظة الخاصة بالمنتجات النباتية نكهة الشوكولاتة.", "يذكر الكتيّب متاجر هيونداي ولوتي للأسواق الحرة وتويوكو إن ضمن قنوات التوزيع في كوريا. ويشير إلى نمو الإيرادات 43 ضعفًا منذ التأسيس و96٪ خلال عام 2025، وإلى هدف التصدير إلى 10 دول بحلول عام 2028."],
};

export default function Leaflet({ locale }) {
  const t = translate(locale);
  const [heading, intro, flavours, names, notes, product, sales] = copy[locale];
  const number = new Intl.NumberFormat(locale);
  return (
    <section id="leaflet" className="leaflet-section">
      <div className="shell section">
        <p className="eyebrow">{t("리플렛")}</p>
        <h2 className="section-title">{heading}</h2>
        <p className="mt-5 max-w-3xl leading-7">{intro}</p>
        <div className="mt-7 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-extrabold">{flavours}</h3>
            <ul className="mt-3 divide-y divide-black/15">
              {names.map((name, index) => <li className="flex justify-between gap-4 py-2" key={name}><span>{name}</span><bdi>{number.format(20)} g · {number.format([73,83,87,84,73][index])} kcal</bdi></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-extrabold">{notes}</h3>
            <p className="mt-3 leading-7">{product}</p>
            <p className="mt-3 leading-7">{sales}</p>
          </div>
        </div>
        <h3 className="mt-9 text-xl font-extrabold">{t("리플렛 원본")}</h3>
        <p className="mt-2 text-sm">{t("리플렛은 제공된 원본 언어로 표시됩니다.")}</p>
        <LeafletFold locale={locale} />
        <div className="flex flex-wrap gap-3 mt-5">
          <a className="outline-button" href="/ojimae-leaflet.pdf" target="_blank" rel="noreferrer">{t("PDF 열기")} ↗</a>
          <a className="outline-button" href="/ojimae-leaflet.pdf" download>{t("원본 PDF 다운로드")} ↓</a>
        </div>
      </div>
    </section>
  );
}
