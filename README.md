# 법무법인 위온 — 홈페이지 개편 샘플 사이트

`https://www.weonlaw.co.kr` 의 실제 공개 정보와 `/workspace/weonlaw-geo/` 의 GEO 자료를 바탕으로 제작한 **정적 샘플 사이트**입니다. 외부 배포·푸시는 하지 않았고, 모든 파일은 이 폴더 안에 있습니다.

## 폴더 구조

```
weonlaw-sample/
├── index.html              메인 (히어로·수상·업무분야 10개·대표 사례·대표변호사·FAQ·사무소)
├── crime.html              형사·사기 전담 안내 (수사 초기 / 사기 피해자 / 사기 방어 3단계 + 형사 FAQ)
├── cases.html              업무사례 28건 — 분야별 정적 JS 필터
├── lawyers.html            구성원 23인 — 직책별 필터
├── assets/
│   ├── style.css           공통 디자인 시스템 (딥네이비 #0F1E36 · 아이보리 · 골드)
│   └── app.js              모바일 메뉴 · 헤더 상태 · 카드 필터 · 등장 애니메이션
├── llms.txt                (GEO) AI 검색용 요약 — weonlaw-geo 원본
├── llms-full.txt           (GEO) AI 검색용 상세 — weonlaw-geo 원본
├── sitemap.xml             (GEO) 235개 URL 제안본 — weonlaw-geo 원본
├── robots.txt              크롤러 안내 (Sitemap 지시자, 온라인상담 게시판 제외)
├── preview-desktop.png     index.html 데스크톱 전체 화면 (1440px)
├── preview-mobile.png      index.html 모바일 전체 화면 (390px, 2x)
└── validate.py             자체 검증 스크립트 (표준 라이브러리만 사용)
```

## 페이지별 핵심

| 페이지 | 구성 |
|---|---|
| `index.html` | 히어로(정체성 + `02-583-7100` + 형사·사기/사례 바로가기), 지표(2023 설립·구성원 23명·사무소 3곳·업무사례 84건), 수상·평가 3건, 대응 방식 3개, 업무분야 10개(형사 강조), 대표 사례 4건, 대표변호사 4인, FAQ 6문항, 사무소 3곳, 푸터(광고책임변호사 곽중혁) |
| `crime.html` | 압수수색 → 피의자신문 → 구속영장 실질심사 / 사기 피해 고소·배상명령·집행 / 사기 혐의 방어·양형, 관련 사례 4건, 형사 FAQ 6문항, 상담 패널 |
| `cases.html` | 전체 28건, 필터 5종(사기 고소·피해 4 / 사기 방어·기소유예 2 / 구속영장·특검 2 / 민사·금융 9 / 형사 일반 15) + 전체. 카드마다 결과 배지, 요지, 담당 변호사, 원문 링크 |
| `lawyers.html` | 대표 5 · 파트너 10 · 미국변호사·변호사 5 · 고문·세무사 3 = 23명. 학력·주요 경력·자격·전문분야·주요 실적 |

## GEO(생성형 검색 최적화) 반영

- **JSON-LD**: 메인 `LegalService` + `Organization` + `FAQPage`, `crime.html` `Service` + `FAQPage`, `cases.html`·`lawyers.html` `CollectionPage` + `ItemList`, 전 페이지 `BreadcrumbList`.
- **FAQ 문구 일치**: 화면에 보이는 질문·답변과 JSON-LD 텍스트를 동일하게 유지(검증 스크립트가 대조).
- **메타**: 페이지별 title·description·canonical·og·twitter, canonical은 모두 `https://www.weonlaw.co.kr/...` 기준.
- **크롤러 파일**: `robots.txt`(Sitemap 지시자), `llms.txt`·`llms-full.txt`·`sitemap.xml` 동봉.
- **인용 가능한 사실 단위**: 대표번호·주소·수상(기관·연도)·사례(날짜·결과)를 카드 단위로 구조화.

## 사실 기준과 쓰지 않은 것

- 모든 정보는 **2026-12-17 기준** 공식 홈페이지 공개 페이지와 홈페이지에 링크된 언론 보도에서 확인된 내용입니다.
- 넣지 않은 것: 수임료·상담 비용, 가짜 후기·평점(`review`/`aggregateRating`), 확인되지 않은 경력, "100% 승소"·"국내 최고" 같은 보장·최상급 표현, 개별 변호사 휴대전화·이메일.
- 업무사례는 모두 "특정 사건의 결과이며 다른 사건의 결과를 보장하지 않는다"는 문구를 함께 표기했습니다(변호사 광고 규정 고려).
- 사이트 하단에 **샘플 시안**임을 명시했습니다. 실제 오픈 시에는 이 문구와 `preview-*.png`를 제거하세요.

## 검증

```bash
cd weonlaw-sample
python3 validate.py
```

검사 항목: HTML 태그 구조·중복 id·h1 개수, 내부 링크/리소스 존재, 페이지 내 앵커, JSON-LD 파싱, FAQ 화면↔스키마 문구 일치, 사례·구성원 카드 수와 필터 값 정합성, CSS 중괄호, JS 괄호, sitemap XML 유효성, 금지 표현.

렌더링 검증(Playwright/Chromium, 로컬 설치본):
- 1440px·390px 모두 가로 스크롤 없음(`scrollWidth == clientWidth`)
- 콘솔·페이지 오류 0건
- 사례 필터 클릭 시 표시 건수 4/2/2/9/15/28, 구성원 필터 5/10/5/3/23
- 모바일 메뉴 열기/닫기와 `aria-expanded` 전환 정상

## 실제 적용 시 체크

1. canonical·og:url을 실제 도메인과 페이지 주소에 맞게 조정
2. `sitemap.xml`은 실제 사이트 URL 기준 제안본이므로, 개편 후 페이지 구조에 맞게 재생성
3. `robots.txt`의 `Disallow: /bbs/board.php?bo_table=online`은 서버 환경(쿼리 매칭)에 따라 동작이 다를 수 있음 — 게시판 head에 `noindex` 병행 권장
4. `llms.txt`·`llms-full.txt`는 웹 루트(`/llms.txt`)에 업로드
5. 구성원 표기가 바뀌면(대표변호사 4인/5인 등) `lawyers.html`과 `LegalService.founder`를 함께 수정
