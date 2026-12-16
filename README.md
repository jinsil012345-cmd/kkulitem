# 꿀아이템 — 번호로 찾는 쇼핑 링크

쇼츠·릴스에 노출한 **번호(101, 102 …)** 를 그대로 검색하면 상품 사진·가격·공식몰 링크가
바로 나오는 정적 사이트입니다. GitHub Pages로 서버비 없이 돌아갑니다.

- 라이브: https://jinsil012345-cmd.github.io/kkulitem/
- 폴더 구조

```
index.html      화면 + 검색/상세 로직 (ITEMS_DATA를 읽어 자동 렌더링)
items.js        ITEMS_DATA — 상품 데이터 (여기만 고치면 됨)
assets/         상품 사진
fonts/          Pretendard woff2
og.html         og-image.png 원본
```

## 상품 추가하는 법

`items.js` 배열에 객체 하나를 추가하고 사진을 `assets/`에 넣으면 끝입니다.

```js
{
  no: "104",                       // 영상에 노출할 3자리 번호 (중복 금지)
  name: "상품명",
  brand: "브랜드",
  summary: "카드에 보이는 한 줄 요약",
  price: 19900,                    // 판매가(원)
  wasPrice: 29900,                 // 정가(원) — 없으면 null
  image: "assets/104.jpg",
  link: "https://...",             // 공식몰 또는 제휴 링크
  linkType: "official",            // "official" | "affiliate"
  channel: "판매처 이름",
  category: "분류",
  tags: ["검색", "키워드"],
  specs: [{ label: "사이즈", value: "..." }],
  checkedAt: "2026-12-17",         // 가격·정보 확인 날짜
  disclosure: "제휴 활동의 일환으로 수수료를 제공받을 수 있습니다."
}
```

번호는 `?q=104` 또는 `#104` 주소로도 바로 열립니다. (프로필 링크를 상품별로 나눌 때 사용)

## 원칙

- 가격·사양은 **판매처 공식 페이지에서 확인한 값**만 적습니다.
- 대가성 고지는 카드·상세·푸터에 항상 노출합니다.
- 상품 사진은 각 브랜드 공식몰 이미지를 상품 소개 목적으로 사용하며, 출처를 푸터에 밝힙니다.
- 가격·재고는 수시로 바뀌므로 "판매처에서 최종 확인" 안내를 유지합니다.
