"use client";

import { useState } from "react";

const shop = "https://noshproject.kr/";
const productPage = "https://busancamellia.shop/NOSHPROJECT";
const products = [
  ["현미맛", "flavour-brown-rice.webp", "#ddae5e"],
  ["땅콩맛", "flavour-peanut.webp", "#789420"],
  ["매운맛", "flavour-spicy.webp", "#c93436"],
  ["초코맛", "flavour-chocolate.webp", "#9d5636"],
  ["불땅콩맛", "flavour-hot-peanut.webp", "#bd2d37"],
  ["오곡맛", "flavour-five-grains.webp", "#a7a525"],
];
const unitPrice = 4500;

const basketText = {
  ko: ["내 장바구니","사진을 잡아 여기로 옮기세요","여기에 놓아 담기","장바구니가 비었어요","담기","수량 줄이기","수량 늘리기","합계","상품 보기","장바구니에 담았습니다"],
  en: ["My market basket","Drag a product photo here","Drop to add","Your basket is empty","Add","Decrease quantity","Increase quantity","Subtotal","View product","added to the basket"],
  tr: ["Pazar sepetim","Ürün fotoğrafını buraya sürükleyin","Eklemek için buraya bırakın","Sepetiniz boş","Ekle","Miktarı azalt","Miktarı artır","Ara toplam","Ürünü incele","sepete eklendi"],
  ar: ["سلّة السوق","اسحب صورة المنتج إلى هنا","أفلت المنتج لإضافته","سلّتك فارغة","أضف","قلّل الكمية","زِد الكمية","المجموع الفرعي","شاهد المنتج","أُضيف إلى السلّة"],
};

const productByPhoto = new Map(products.map(([name, photo]) => [photo, name]));

export default function Catalog({ t, locale }) {
  const [basket, setBasket] = useState({});
  const [dragging, setDragging] = useState("");
  const [over, setOver] = useState(false);
  const [message, setMessage] = useState("");
  const [heading, hint, dropHint, empty, add, decrease, increase, subtotal, view, added] = basketText[locale];
  const items = Object.entries(basket);
  const count = Object.values(basket).reduce((total, quantity) => total + quantity, 0);
  const total = count * unitPrice;
  const money = new Intl.NumberFormat(locale, { style: "currency", currency: "KRW" });

  function changeQuantity(photo, delta) {
    const product = productByPhoto.get(photo);
    if (!product) return;
    setBasket((previous) => {
      const next = { ...previous };
      const quantity = (next[photo] || 0) + delta;
      if (quantity > 0) next[photo] = quantity;
      else delete next[photo];
      return next;
    });
    if (delta > 0) setMessage(t(product) + " · " + added);
  }

  function startDrag(event, photo) {
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("text/plain", photo);
    const picture = event.currentTarget.querySelector("img");
    event.dataTransfer.setDragImage(picture, picture.clientWidth / 2, picture.clientHeight / 2);
    setDragging(photo);
  }

  function resetDrag() {
    setDragging("");
    setOver(false);
  }

  return (
    <div className="market-catalog">
      <div>
        <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 xl:grid-cols-3">
          {products.map(([name, photo, accent]) => (
            <article key={name} className="stall-product flavour-card" style={{ "--flavour-accent": accent }}>
              <div className="product-photo overflow-hidden relative stall-photo" draggable data-dragging={dragging === photo}
                onDragStart={(event) => startDrag(event, photo)} onDragEnd={resetDrag}>
                <img className="h-full w-full object-contain" src={"/image/" + photo} alt={t(name)} loading="lazy" draggable={false} />
                <span className="tag">20 g</span>
              </div>
              <div className="stall-copy">
                <a href={productPage} className="stall-title" aria-label={t(name) + " · " + view}>
                  <h3 className="text-lg font-extrabold tracking-tight">{t(name)}</h3><span aria-hidden="true">↗</span>
                </a>
                <div className="stall-price"><bdi>{money.format(unitPrice)}</bdi>
                  <button type="button" className="stall-add" aria-label={t(name) + " · " + add} onClick={() => changeQuantity(photo, 1)}><span aria-hidden="true">＋</span> {add}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <aside className="market-basket" data-over={over} data-dragging={!!dragging}
        onDragOver={(event) => {
          if (!dragging) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
          setOver(true);
        }}
        onDragLeave={(event) => {
          if (!event.relatedTarget || !event.currentTarget.contains(event.relatedTarget)) setOver(false);
        }}
        onDrop={(event) => {
          if (!dragging) return;
          event.preventDefault();
          const photo = event.dataTransfer.getData("text/plain");
          if (photo === dragging) changeQuantity(photo, 1);
          resetDrag();
        }}>
        <div className="basket-heading">
          <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 11h22l-3 13H6L3 11Zm5 0 4-7m8 7-4-7M10 15l1 5m7-5-1 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <h3>{heading}</h3><bdi className="basket-count">{count}</bdi>
        </div>
        <p className="basket-hint">{over ? dropHint : hint}</p>
        {!count && <p className="basket-empty">{empty}</p>}
        <ul className="basket-items">
          {items.map(([photo, quantity]) => {
            const name = productByPhoto.get(photo);
            return <li key={photo}>
              <img src={"/image/" + photo} alt="" loading="lazy" />
              <div><a href={productPage}>{t(name)} ↗</a>
                <div className="basket-quantity">
                  <button type="button" aria-label={t(name) + " · " + decrease} onClick={() => changeQuantity(photo, -1)}>−</button>
                  <bdi>{quantity}</bdi>
                  <button type="button" aria-label={t(name) + " · " + increase} onClick={() => changeQuantity(photo, 1)}>+</button>
                </div>
              </div>
            </li>;
          })}
        </ul>
        <div className="basket-total"><span>{subtotal}</span><bdi>{money.format(total)}</bdi></div>
        <a className="basket-checkout" href={shop}>{t("구매하러 가기")} <span aria-hidden="true">↗</span></a>
        <p className="basket-shop-note">{t("공식몰에서 맛과 수량을 다시 선택해 주세요.")}</p>
        <p className="sr-only" role="status">{message} {count}</p>
      </aside>
    </div>
  );
}

