import "./globals.css";

export const metadata = {
  title: "자갈치오지매 · 부산을 한 입에",
  description: "부산 자갈치시장에서 시작한 노쉬프로젝트의 김스낵과 건어물 간식을 만나보세요.",
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body>{children}</body></html>;
}
