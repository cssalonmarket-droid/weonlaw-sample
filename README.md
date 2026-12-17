# 법무법인 위온 — 홈페이지 개편 시안 (8페이지)

`https://www.weonlaw.co.kr` 의 실제 공개 화면에서 **톤·폰트·색을 추출해 맞추고**, 홈페이지를 8개 페이지로 나눈 정적 시안입니다.
`/workspace/weonlaw-geo/` 의 GEO 자료(`llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt`)와 홈페이지 공개 사실만 사용했습니다.

- 라이브: https://cssalonmarket-droid.github.io/weonlaw-sample/
- 기준일: 2026-12-17

## 1. 실제 사이트 톤·폰트 추출 결과

| 항목 | 실제 사이트(weonlaw.co.kr) | 이 시안 |
|---|---|---|
| 본문 폰트 | Noto Sans KR, dotum, sans-serif · 15px · 자간 -0.5px | Noto Sans KR · 16px(모바일 15.5px) · 자간 -0.03em |
| 제목 폰트 | Noto Serif KR (섹션 제목·배지) · 히어로는 Noto Sans KR 700 | 섹션 제목 Noto Serif KR 700, 홈 히어로 Noto Sans KR 700 |
| 영문 라벨 | Outfit / Montserrat / Poppins (대문자·자간 넓게) | Outfit (eyebrow·숫자·전화번호) |
| 기본 배경 | #ffffff | #ffffff |
| 포인트(딥네이비) | #1c1d3b · #262b58 · 호버 #26266a | `--navy-800 #1c1d3b`, `--navy-700 #262b58` |
| 포인트(골드) | #a08344 · #b1885d · #483217 | `--gold #a08344`, `--gold-2 #b99a63`, `--bronze #483217` |
| 본문 텍스트 | #666666 / 제목 #333333 | `--body #5a5a62` / `--ink #26262e` |
| 푸터 | #1c1c22 | #1c1c22 |
| 보조 배경 | #f7f7f7 계열 | `--bg-soft #f8f7f4` |

기존 시안의 아이보리·짙은 골드 톤을 실제 사이트의 **화이트 + 딥네이비 + 브론즈골드 + Noto Serif KR** 조합으로 교체했습니다.

## 2. 페이지 구조

| 페이지 | 내용 |
|---|---|
| `index.html` | 히어로(키네틱 타이포·패럴랙스 스카이라인·키워드 로테이션), 지표 카운트업, 철학, 수상·평가, 강점, 업무분야 10, 대표 사례 캐러셀, 대표변호사 4, FAQ, 사무소, CTA |
| `about.html` | 인사말·철학(‘We-on’ 의미), 강점 4, 수상·인증 3 + 최근 언론 5, 연혁 11단계 타임라인, 지표 |
| `lawyers.html` | 구성원 23명 — 직책 필터(5/10/5/3) + 키워드 검색 + 클릭 시 상세 프로필 모달 |
| `practice.html` | 업무분야 10개 — 좌측 탭 전환, 주요 업무·관련 구성원·관련 사례, 형사 탭은 `crime.html` 연결 |
| `crime.html` | 형사·사기 전담 — 수사 초기 / 사기 피해자 / 사기 혐의 방어 3단계 + 관련 사례 4 + FAQ 6 |
| `cases.html` | 업무사례 28건 — 5개 분야 필터 + 실시간 검색 + 클릭 시 상세 모달 |
| `news.html` | 소식·자료 — 위온소식 18 / 언론보도 25 / 뉴스레터 15 / 법률정보·FAQ 탭 |
| `location.html` | 서울·대구·울산 사무소 탭 + 주소·연락처·네이버/카카오 지도 링크 + 공통 연락처 |

폴더

```
weonlaw-sample/
├── index.html  about.html  lawyers.html  practice.html
├── crime.html  cases.html  news.html     location.html
├── assets/
│   ├── style.css   공통 디자인 시스템 (실사이트 톤·폰트 기준)
│   └── app.js      진행바·스티키 헤더·모바일 메뉴·리빌·카운트업·
│                   패럴랙스·캐러셀·탭·필터/검색·모달·FAQ·서브내비
├── llms.txt  llms-full.txt  sitemap.xml  robots.txt   (GEO 원본 유지)
└── validate.py   로컬 검증 스크립트 (배포 제외)
```

## 3. 동적 인터랙션

- **히어로**: 라인별 키네틱 타이포, 22초 주기 은은한 글로우, 스크롤 패럴랙스 스카이라인, 마우스 시차, 3.2초 키워드 로테이션
- **숫자 카운트업**: 2023년 / 23명 / 3곳 / 84건 — 뷰포트 진입 시 1.5초 이징
- **캐러셀**: 대표 사례 9장, 3장씩 3페이지 — 자동 6.2초, 정지/재개, 화살표·점·키보드·스와이프, 진행 점 표시
- **탭**: 업무분야 10, 소식 4, 사무소 3 — ARIA tab 패턴, 방향키 이동, URL 해시 연동(`#civil`, `#media`, `#ulsan`)
- **필터 + 검색**: 사례 28건·구성원 23명 — 칩 필터와 키워드 검색 결합, 결과 수 실시간 갱신, 빈 결과 안내, 110ms 디바운스
- **상세 모달**: 카드 클릭 시 프로필/사례 상세 — 포커스 트랩, ESC·배경 클릭 닫기, 스크롤 잠금, 포커스 복귀
- **리빌**: IntersectionObserver + `--i` 스태거, `prefers-reduced-motion`에서 전부 비활성
- **기타**: 상단 스크롤 진행 바, 스티키 헤더 축소·배경 전환, 부드러운 FAQ 아코디언(한 번에 하나), 맨 위로 버튼, 모바일 전체화면 메뉴
- JS 없이도 모든 본문이 보이도록 `.js` 클래스 기반으로 리빌을 적용했습니다.

## 4. GEO(생성형 검색 최적화)

- **JSON-LD**: `LegalService` + `Organization` + `WebSite` + `FAQPage`(홈), `AboutPage`(소개), `CollectionPage`+`ItemList`(구성원·업무분야·사례·소식), `Service`+`FAQPage`(형사), `ContactPage`+사무소 3곳 `LegalService`/`GeoCoordinates`(오시는길), 전 페이지 `BreadcrumbList`
- **FAQ 문구 일치**: 화면 텍스트와 스키마 텍스트를 동일하게 생성 (검증 스크립트가 대조)
- **메타**: 페이지별 title·description·canonical·og·twitter. canonical은 현재 배포 위치(`cssalonmarket-droid.github.io/weonlaw-sample/…`) 기준
- **크롤러 파일**: `robots.txt`, `llms.txt`, `llms-full.txt`, `sitemap.xml` 유지. `sitemap.xml`은 실사이트 235개 URL 제안본이라 샘플 페이지 URL은 넣지 않았고, 8개 페이지는 상단·푸터 내비게이션으로 모두 연결했습니다.
- **인용 가능한 단위**: 대표번호·주소(3곳)·수상(기관·연도)·사례(게시일·결과·담당)·협약/위촉을 카드 단위로 구조화

### 실제 오픈 시 canonical 매핑

| 시안 | 실사이트 경로 |
|---|---|
| `index.html` | `https://www.weonlaw.co.kr/` |
| `about.html` | `/page/greetings.php?me_code=1010` |
| `lawyers.html` | `/page/lawyer.php?me_code=2010` |
| `practice.html` | 업무분야 허브 신설 (개별 분야는 `/page/*.php?me_code=30xx`) |
| `crime.html` | `/page/crime.php?me_code=3010` |
| `cases.html` | `/bbs/board.php?bo_table=case1` |
| `news.html` | `/bbs/board.php?bo_table=news` |
| `location.html` | `/page/location.php?me_code=1020` |

## 5. 사실 기준과 쓰지 않은 것

- 모든 정보는 2026-12-17 기준 홈페이지 공개 페이지와 링크된 언론 보도에서 확인된 내용입니다.
- 넣지 않은 것: 수임료·상담 비용, 가짜 후기·평점(`review`/`aggregateRating`), 확인되지 않은 경력, “100% 승소”·“국내 최고” 같은 보장·최상급 표현, 개별 변호사 휴대전화·이메일(모달에도 표시하지 않음).
- 업무사례에는 “특정 사건의 결과이며 다른 사건의 결과를 보장하지 않는다”는 문구를 함께 표기했습니다(변호사 광고 규정 고려).
- 지도는 외부 지도 SDK 없이 만든 **약도**이며, 실제 위치는 네이버·카카오 지도 링크로 확인하도록 안내했습니다.
- 사이트 하단에 **샘플 시안**임을 명시했습니다. 실제 오픈 시 이 문구와 `validate.py`를 제거하세요.

## 6. 검증

```bash
cd weonlaw-sample
python3 validate.py
```

검사 항목: 태그 구조·중복 id·h1 1개·필수 메타, 내부 링크/앵커, JSON-LD 파싱, FAQ 화면↔스키마 일치, 카드 수(23·28·10)·필터 문구, 페이지 상호 링크, 동적 UI 마커, sitemap XML, CSS/JS 균형, 금지 표현.

렌더링 검증(Playwright/Chromium, 로컬):
- 1440·1024·768·390px 모두 가로 스크롤 없음, 콘솔·페이지 오류 0건
- 사례 필터 4/2/2/9/15/28건, 구성원 필터 5/10/5/3/23명, 검색 결합 동작
- 모달 열기/ESC·배경 닫기/포커스 복귀, 탭 해시 진입(`#civil`, `#media`, `#ulsan`), 캐러셀 자동·수동 이동, FAQ 아코디언, 모바일 메뉴 열기/닫기

## 7. 배포

GitHub: `cssalonmarket-droid/weonlaw-sample` (`main`, GitHub Pages)
→ https://cssalonmarket-droid.github.io/weonlaw-sample/
