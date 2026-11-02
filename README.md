<p align="center">
  <a href="https://seoulro.site/">
    <img src="public/icons/logo.png" alt="서울로 서비스 바로가기" width="200" />
  </a>
</p>

# 서울로 (strangemap)

> **서울시 빅데이터 활용경진대회 창업(개발)부문 최우수상 수상작**
>
> 실시간 혼잡도로 지금 가기 좋은 곳을 찾고, AI의 방문 안내와 맞춤 코스로 서울 여행을 이어가는 지도 서비스입니다.

**서비스**: [seoulro.site](https://seoulro.site/) · **AI 에이전트 서버**: [seoddhh/lewisai](https://github.com/seoddhh/lewisai)

---

## 프로젝트 개요

서울에는 갈 만한 장소와 문화행사가 많지만, 실제로 외출을 준비할 때는 여러 정보를 따로 찾아야 합니다. 지금 얼마나 붐비는지, 그곳에서 무엇을 할 수 있는지, 주변에는 어떤 행사가 있는지 확인한 뒤 방문 순서와 이동 방법까지 정해야 합니다.

서울로는 **“지금 어디에 가면 좋을까?”라는 질문에 서울시 공공데이터와 AI를 함께 활용해 답하는 서비스**로 시작했습니다. 혼잡도 API로 장소의 현재 상황을 보여주고, AI가 볼거리·방문 팁·추천 시간대·인근 문화행사를 함께 안내합니다.

이후 직접 고른 테마별 관광 코스와 **나만의 코스 만들기**를 더해, 장소를 발견하는 단계에서 실제 여행 일정을 구성하는 단계까지 확장했습니다. 서울에서 짧은 외출을 계획하는 현지인과 여러 날의 일정을 준비하는 여행자가 각자의 조건에 맞게 이용할 수 있도록 설계했습니다.

이 저장소는 지도 화면, 코스 탐색, 사용자 입력 UI와 함께 외부 데이터 조회·AI 서버 연결을 담당하는 Next.js 애플리케이션입니다.

---

## 주요 기능

### 1. 나만의 코스 만들기

**여행 조건을 몇 단계로 선택하면 방문 장소와 시간표를 갖춘 코스를 만듭니다.**

- **상황에 맞는 질문**: 현지인은 외출 시간대를, 관광객은 여행 일수를 선택합니다. 동행인·목적·지역·식사·혼잡도 선호·일정 밀도를 차례로 고를 수 있습니다.
- **일정과 추천 근거**: AI 서버가 방문 순서와 시간표를 구성하고, 각 장소를 추천한 이유와 그곳에서 할 일을 함께 제공합니다. 식사를 선택하면 식당 후보도 연결합니다.
- **생성 진행 상황 표시**: 서버가 보내는 진행 이벤트를 받아 코스를 만드는 과정을 화면에 표시합니다. 실패한 경우에는 재시도할 수 있습니다.
- **지도에서 동선 확인**: 완성된 코스를 방문 순서에 맞춰 지도와 상세 카드에 표시합니다. ‘다시 만들기’로 같은 조건에서 다른 코스를 요청할 수 있습니다.
- **브라우저 저장**: 생성한 코스와 선택 조건을 브라우저에 저장해 다시 열어볼 수 있습니다.

현재 나만의 코스 생성 화면은 데스크톱 사이드바에서 제공합니다. AI 서버의 처리 구조와 추천 로직은 [lewisai README](https://github.com/seoddhh/lewisai#readme)에 정리되어 있습니다.

### 2. 혼잡도를 반영한 AI 장소 안내

**장소 소개에 현재 상황을 더해, 방문 여부를 판단하는 데 필요한 정보를 제공합니다.**

- 서울시 실시간 도시데이터의 혼잡도와 예보를 조회하고, 날씨·운영 정보·장소 설명을 AI의 입력으로 구성합니다.
- 장소의 핵심 경험, 볼거리, 실용적인 방문 팁, 추천 시간대, 혼잡을 피하는 요령을 카드로 나누어 보여줍니다.
- 주변 문화행사는 실제 행사 API에서 조회합니다. 종료된 행사를 제외하고, 장소와의 거리를 기준으로 가까운 행사를 연결합니다.
- **현재 혼잡도와 미래 방문 시각의 예상 혼잡도를 구분**합니다. 장소 안내는 현재 상황을, AI 일정의 장소 카드는 서버가 제공한 방문 시각의 예보를 활용합니다.

예를 들어 같은 장소라도 혼잡 예보와 날씨가 제공되면, 단순한 소개에 더해 방문 시간을 조절하거나 준비물을 챙기는 데 도움이 되는 안내를 생성합니다.

### 3. 추천 관광 코스

**직접 구성한 테마 코스를 지도 위에서 따라가며 서울을 탐색할 수 있습니다.**

- 역사, 야경·자연, 서울 배경 콘텐츠, 핫플레이스, 문화, 로컬, 운동 등 관심사별로 코스를 탐색합니다.
- 코스별 방문 장소, 동선, 소요시간, 예상 비용, 추천 시간과 장소별 팁을 제공합니다.
- 지도에 코스 시작점을 표시하고, 가까운 시작점들은 묶어서 보여주어 주변 코스를 찾기 쉽게 했습니다.
- 사전 계산한 경로를 우선 불러와 코스의 이동 흐름을 표시하고, 방향 화살표와 순서 마커로 진행 방향을 안내합니다.

### 함께 제공하는 기능

| 기능 | 설명 |
|---|---|
| 장소·문화행사 탐색 | 서울 명소와 진행 중인 문화행사를 검색하고 지도에서 확인 |
| 실시간 혼잡도 보기 | 장소별 혼잡 수준과 데이터 기준 시각 확인 |
| 길찾기 | 도보·버스·지하철 경로와 승하차·환승 정보 확인 |
| 모바일 지도 UI | 하단 내비게이션과 드래그 가능한 패널로 지도·목록 탐색 |
| 한·영 전환 | 주요 지도·탐색 화면의 문구와 AI 장소 안내에 한국어·영어 지원 |
| 코스·명소 콘텐츠 페이지 | 지도 외에도 개별 URL로 코스와 명소 소개 열람·공유 |

---

## 수상 및 서비스 운영

- **서울시 빅데이터 활용경진대회 창업(개발)부문 최우수상 수상**
- **검색을 통한 서비스 발견 경로 구축**: 별도 홍보 없이도 사용자가 서울 명소와 여행 코스를 찾다가 서비스를 발견할 수 있도록, 검색 가능한 콘텐츠 페이지와 SEO 구조를 추가했습니다.
- **운영 데이터 수집 기반 마련**: GA4로 주요 탭 이용과 코스 생성 성공·실패를 기록하고, 사용자 피드백을 받을 수 있는 창구를 추가했습니다.

---

## 기술 스택 & 선택 이유

| 기술 | 사용 목적과 선택 이유 |
|---|---|
| **Next.js 16 · App Router** | 화면과 서버 API를 한 프로젝트에서 구성해 프로토타입을 빠르게 만들고 배포·운영 경로를 단순하게 유지합니다. Route Handler에서 외부 API 키와 응답 가공을 관리하고, 명소·코스 소개는 서버에서 렌더링합니다. |
| **React 19 · TypeScript** | 지도, 사이드바, 코스 상세 화면을 컴포넌트로 구성합니다. 장소·코스·이동 구간의 타입을 공유해 서로 다른 API 응답이 화면으로 전달되는 구조를 명확히 합니다. |
| **Tailwind CSS 4** | 지도 위 카드와 패널의 스타일을 구성하고, 데스크톱과 모바일에 맞는 레이아웃을 구현합니다. |
| **네이버 지도 JavaScript API** | 장소 마커, 경로선, 지도 이동과 좌표 기반 상호작용을 구현하는 지도의 기반입니다. 장소 검색과 주소 변환은 별도 서버 API로 연결합니다. |
| **서울시·공공데이터 API** | 인구 혼잡도, 문화행사, 대중교통 경로·도착 정보 등 방문과 이동에 필요한 데이터를 가져옵니다. |
| **OpenRouter / Gemini API** | Next.js의 AI 장소 안내와 추천 API에서 사용합니다. OpenRouter 키가 있으면 해당 경로를 사용하고, 키가 없으면 Gemini 직접 호출을 사용합니다. |
| **Python · FastAPI · LangGraph · LangChain** | 별도 저장소인 lewisai에서 장소 검색·선정·시간표 구성을 담당합니다. Python 기반 LangGraph·LangChain 생태계를 활용하고, 에이전트 기능을 웹 애플리케이션과 분리해 관리합니다. |
| **SSE 스트리밍** | AI 서버의 진행 상황과 최종 결과를 Next.js를 거쳐 브라우저로 전달합니다. 코스 생성 중에도 사용자가 진행 상태를 확인할 수 있습니다. |
| **Vercel · Google Analytics 4** | 웹 애플리케이션을 배포하고, 코스 생성 성공·실패와 주요 화면 이용 이벤트를 기록합니다. |

### Next.js와 Python AI 서버의 역할 분리

초기 서비스의 화면과 데이터 조회는 Next.js 안에서 구현했습니다. 나만의 코스를 고도화하면서 장소 검색, 후보 선정, 시간표 계산처럼 여러 단계를 거치는 기능은 Python AI 서버로 분리했습니다.

이는 LangGraph·LangChain의 Python 생태계를 활용하기 위한 선택입니다. LangGraph로 검색 → 선정 → 시간표 구성 → 정보 보강의 흐름을 관리하고, 웹 애플리케이션은 사용자 입력과 지도 표현에 집중합니다. **방문 순서와 일정은 AI 서버가 확정하며, strangemap은 그 순서를 유지한 채 경로를 표시합니다.**

이 분리는 나만의 코스 에이전트에 적용됩니다. 기존 AI 장소 안내와 장소 추천 API는 Next.js에서 LLM을 호출하는 구조를 유지합니다.

---

## 서비스 아키텍처

### 1. 전체 구성 — 웹 애플리케이션과 AI 서버

브라우저는 지도와 사용자 입력을 담당하고, Vercel의 Next.js 서버는 공공데이터 조회·응답 가공·AI 호출을 담당합니다. 나만의 코스는 별도 Python 서버인 lewisai로 전달하며, 장소 안내와 기존 장소 추천은 Next.js에서 LLM을 호출합니다.

```mermaid
flowchart TB
    subgraph CLIENT["사용자 브라우저 · React"]
        direction LR
        UI["탐색 화면<br/>장소 · 행사 · 혼잡도 · 길찾기"]
        WIZARD["MyCoursePanel<br/>여행 조건 선택 · 생성 진행 표시"]
        MAP["MapView · 상세 카드<br/>네이버 지도 SDK · 마커 · 경로선"]
        STORE[("localStorage<br/>코스 · 선택 조건 · 생성 횟수")]
        UI --> MAP
        WIZARD -->|"완성 코스"| MAP
        MAP <-->|"코스 보관·복원"| STORE
        WIZARD -->|"생성 횟수 확인·갱신"| STORE
    end

    subgraph WEB["Vercel · Next.js App Router"]
        direction LR
        PLACE["장소·AI 안내 API<br/>/api/poi · /api/places/congestion<br/>/api/ai-info · /api/ai-recommend"]
        ROUTE["검색·교통 API<br/>/api/geocode · /api/transit/*<br/>/api/bus/* · /api/subway/*"]
        BFF["코스 생성 중계<br/>POST /api/course<br/>내부 인증 헤더 · SSE 전달"]
        SEO["서버 렌더링 콘텐츠<br/>/spots · /courses · 개별 상세<br/>Metadata · JSON-LD · Sitemap"]
    end

    subgraph REPO["저장소의 콘텐츠·경로 데이터"]
        CATALOG[("명소 JSON · 테마 코스 TS<br/>장소 설명 · 좌표 · 이미지")]
        GEOMETRY[("public/courses/routes<br/>사전 계산·수동 편집 경로 JSON")]
    end

    subgraph AI["lewisai · Python AI 서버"]
        direction LR
        ENTRY["FastAPI<br/>POST /agent/chat/stream<br/>내부 토큰 검증"]
        GRAPH["LangGraph · LangChain<br/>의도 분석 → 장소 검색·선정<br/>시간표 계산 → 정보 보강·결과 조립"]
        VECTOR[("Chroma<br/>장소 벡터 인덱스")]
        MEALS[("권역별 식당 캐시<br/>식사·주변 식당 후보")]
        ENTRY --> GRAPH
        GRAPH -->|"의미 검색"| VECTOR
        GRAPH -->|"식당 후보 조회"| MEALS
    end

    subgraph EXTERNAL["외부 데이터·AI 서비스"]
        SEOUL["서울시 도시데이터·문화행사<br/>혼잡도 · 예보 · 날씨 · 행사"]
        TRANSIT["공공 교통 API<br/>버스·지하철 경로 · 도착 · 혼잡도"]
        NAVER["네이버 검색·Geocoding<br/>장소 검색 · 주소 좌표 변환"]
        OSRM["공개 OSRM<br/>구간 경로 좌표 조회"]
        WEB_LLM["OpenRouter / Gemini<br/>웹의 장소 안내·추천용 LLM"]
        AGENT_LLM["AI 서버의 챗 LLM<br/>장소 선정 · 설명 생성"]
        EMBED["Upstage 임베딩 API<br/>검색어 벡터 변환"]
    end

    UI -->|"장소·혼잡도·안내 요청"| PLACE
    UI -->|"검색·길찾기 요청"| ROUTE
    WIZARD -->|"chips · message · seed"| BFF
    BFF -->|"AI_SERVER_URL · X-Internal-Token"| ENTRY
    ENTRY ==>|"progress · final · error"| BFF
    BFF ==>|"SSE 스트림"| WIZARD
    PLACE --> SEOUL
    PLACE --> WEB_LLM
    ROUTE --> NAVER
    ROUTE --> TRANSIT
    ROUTE --> OSRM
    GRAPH --> SEOUL
    GRAPH --> AGENT_LLM
    GRAPH --> EMBED
    CATALOG --> PLACE
    CATALOG --> SEO
    CATALOG --> UI
    SEO -->|"명소·코스 소개 HTML"| UI
    GEOMETRY -->|"저장 경로 우선 사용"| MAP

    classDef client fill:#eaf2ff,stroke:#5276ad,color:#172c4d
    classDef web fill:#fff4df,stroke:#c3913f,color:#503616
    classDef agent fill:#eaf6ed,stroke:#598b63,color:#23442a
    classDef data fill:#f2eef9,stroke:#8b75ae,color:#3d2d54
    class UI,WIZARD,MAP client
    class PLACE,ROUTE,BFF,SEO web
    class ENTRY,GRAPH agent
    class STORE,CATALOG,GEOMETRY,VECTOR,MEALS data
```

굵은 화살표는 코스 생성 이벤트가 브라우저로 돌아오는 SSE 응답입니다. 일반 API는 JSON을 반환하고, 지도 SDK는 브라우저에서 최종 마커와 경로를 그립니다. AI 서버의 벡터 인덱스·식당 캐시는 웹 저장소의 명소·테마 코스 데이터와 별도로 관리합니다.

### 2. 나만의 코스 — 요청부터 저장·지도 표시까지

```mermaid
sequenceDiagram
    autonumber
    actor User as 사용자
    participant UI as MyCoursePanel
    participant BFF as Next.js /api/course
    participant Agent as lewisai · FastAPI / LangGraph
    participant Data as Chroma · 식당 캐시 · 서울시 API
    participant Models as 임베딩 API · 챗 LLM
    participant Map as 응답 변환 · MapView
    participant Store as localStorage

    User->>UI: 여행 조건 선택 후 코스 생성
    UI->>Store: 생성 가능 횟수 확인·차감
    UI->>BFF: POST chips + message + seed
    BFF->>Agent: POST /agent/chat/stream + X-Internal-Token
    Agent->>Agent: 내부 토큰 검증 · 입력 조건 해석
    Note over Agent: parse_intent → plan → retrieve → select_places<br/>→ fit_schedule → meals → enrich → nearby → compose
    Agent->>Models: 검색어 임베딩 · 장소 선정·설명 생성
    Models-->>Agent: 검색어 벡터 · 구조화된 생성 결과
    Agent->>Data: 장소 검색 · 식당 후보 · 방문 시각 혼잡 예보·행사
    Data-->>Agent: 장소·식당 후보와 공공데이터
    Note over Agent,Models: 외부 조회와 모델 호출은 필요한 노드에서 수행<br/>방문 순서·시간 계산은 서버 로직으로 확정

    loop 노드 진행 이벤트 수신
        Agent-->>BFF: SSE progress
        BFF-->>UI: 원본 스트림 전달
        UI-->>User: 생성 단계 표시
    end

    alt 코스 생성 성공
        Agent-->>BFF: SSE final · 확정된 stops와 시간표
        BFF-->>UI: final payload 전달
        UI->>Map: buildCourseFromAgent → ThemeCourse
        Note over UI,Map: 장소·식사·자유 방문 슬롯 변환<br/>서버가 정한 방문 순서 유지
        Map->>Store: 생성 코스·선택 조건 저장
        Map->>Map: 구간 경로 로드 · 마커·상세 카드 표시
        Map-->>User: 완성 코스 탐색
    else 서버·네트워크·응답 처리 실패
        BFF-->>UI: SSE error 또는 요청·스트림 오류
        UI->>Store: 생성 횟수 환불
        UI-->>User: 오류 안내 · 재시도
    end
```

위 순서도에서 외부 조회·모델 호출은 역할별로 묶어 표현했습니다. 실제 노드별 호출 순서와 병렬 처리는 [lewisai 파이프라인](https://github.com/seoddhh/lewisai#langgraph-파이프라인)을 따릅니다. SSE는 `fetch` 응답의 스트림을 읽어 처리하며, Next.js 중계 API는 AI 결과를 다시 생성하지 않고 그대로 전달합니다.

### 3. 지도 경로 — 사전 계산과 실행 중 대체 흐름

```mermaid
flowchart TB
    subgraph PREP["개발·콘텐츠 준비 단계"]
        PRECOMPUTE["precompute-routes.mts<br/>테마 코스의 인접 장소 경로 계산"]
        EDITOR["개발용 route-editor<br/>자동 경로 수정 · 장소쌍 구간 저장"]
        SAVED[("코스별 경로 JSON<br/>public/courses/routes")]
        PAIRS[("장소쌍 경로 JSON<br/>public/courses/segments · 저장된 경우")]
        PRECOMPUTE -->|"자동 생성 · 수동 편집본 보호"| SAVED
        EDITOR -->|"수동 편집 경로"| SAVED
        EDITOR --> PAIRS
    end

    subgraph RUNTIME["브라우저 · 코스의 인접 장소마다 처리"]
        START["테마 코스 또는 AI 코스 열기"]
        COURSE{"코스별 저장 경로에<br/>해당 구간이 있는가?"}
        SEGMENT{"장소쌍 저장 경로가 있고<br/>끝점이 각 장소의 50m 이내인가?"}
        DIRECTION["진행 방향 맞춤<br/>끝점 좌표를 장소 좌표로 보정"]
        WALK["GET /api/transit/walk<br/>OSRM 좌표 조회 · 응답 캐시"]
        VALID{"사용 가능한 경로인가?<br/>경로 길이 ≤ 직선거리 × 2.5 + 0.6km"}
        STRAIGHT["직선 연결로 대체<br/>상세 보행 경로가 아닌 연결 표시"]
        DRAW["네이버 지도 SDK<br/>경로선 · 순서 마커 · 방향 화살표"]

        START --> COURSE
        COURSE -->|"있음"| DRAW
        COURSE -->|"없음"| SEGMENT
        SEGMENT -->|"조건 충족"| DIRECTION
        DIRECTION --> DRAW
        SEGMENT -->|"없음·끝점 불일치"| WALK
        WALK --> VALID
        VALID -->|"성공·기준 충족"| DRAW
        VALID -->|"조회 실패·좌표 없음·과도한 우회"| STRAIGHT
        STRAIGHT --> DRAW
    end

    SAVED -.->|"1순위 조회"| COURSE
    PAIRS -.->|"2순위 조회"| SEGMENT
```

사전 계산은 콘텐츠를 준비할 때 별도로 실행합니다. AI가 새로 만든 코스는 코스별 저장 경로가 없는 경우가 많으므로 장소쌍 재사용과 실시간 조회를 순서대로 시도합니다. 경로 좌표를 가져오는 과정은 지도 표현을 위한 것이며, AI 서버가 확정한 방문 순서를 바꾸지 않습니다.

### 데이터 저장과 캐시의 범위

| 위치 | 저장·처리하는 내용 | 범위 |
|---|---|---|
| 브라우저 `localStorage` | 코스·선택 조건·열어본 코스·하루 생성 횟수 | 해당 브라우저에 보관 |
| 저장소의 정적 파일 | 명소·테마 코스·사진·사전 계산 경로 | 배포에 포함되는 콘텐츠 |
| Next.js 장소 안내 메모리 캐시 | 생성한 AI 장소 안내, 30분 TTL | 서버 인스턴스별 임시 캐시 |
| Next.js 외부 조회 캐시 | 혼잡도 5분·날씨 10분·행사 1시간·도보 경로 12시간 등 | 각 API의 `revalidate` 설정에 따름 |
| lewisai의 Chroma·식당 캐시 | 검색할 장소 벡터와 권역별 식당 데이터 | AI 서버에서 관리 |

운영 관측은 브라우저의 GA4 이벤트로 연결하고, 사용자 피드백은 설정 시 `/api/feedback` → Google Apps Script로 전달합니다. 이 두 흐름은 코스 생성·지도 표시와 별도로 동작합니다.

### 주요 API

| 경로 | 역할 |
|---|---|
| `GET /api/poi` | 문화행사와 서울 명소 목록 |
| `GET /api/places/congestion` | 장소 혼잡도 조회 |
| `GET /api/ai-info` | 혼잡도·주변 행사 등을 반영한 AI 장소 안내 |
| `POST /api/ai-recommend` | 조건에 맞는 장소 추천 |
| `POST /api/course` | lewisai 코스 생성 요청 및 SSE 중계 |
| `GET /api/geocode` | 장소·주소 검색과 좌표 확인 |
| `GET /api/transit/*` | 도보·버스·지하철·혼합 경로 조회 |
| `GET /api/bus/*`, `GET /api/subway/*` | 대중교통 도착·혼잡도·노선 구간 정보 |

---

## 구현 과정에서의 문제 해결

### 1. 여러 API를 하나의 장소·경로 정보로 연결하기

혼잡도, 문화행사, 교통 API는 장소를 부르는 이름과 응답 형식이 서로 달랐습니다. 지도에서 사용하는 좌표를 연결해야 하고, 교통 API의 XML 응답은 화면에서 사용할 수 있는 데이터로 바꿔야 했습니다.

서버에서 응답을 공통 장소·이동 구간 모델로 정리하고, XML의 단일 항목과 배열 응답을 정규화했습니다. AI 장소 안내에서는 혼잡도·날씨·행사 조회를 병렬로 실행하고 각 요청에 타임아웃을 두었습니다. 일부 조회가 실패하면 확보한 데이터로 안내를 구성하도록 처리했습니다.

행사는 한국 시간 기준으로 종료 여부를 판단하고, 좌표와 거리로 주변 행사를 추렸습니다. 이렇게 **여러 출처의 데이터를 사용자가 보고 있는 장소를 기준으로 연결**했습니다.

### 2. 많은 정보를 지도에서 직관적으로 보여주기

지도에 장소, 행사, 경로, 코스 상세를 함께 표시하면 정보가 겹치고 다음 행동을 찾기 어려워집니다. 특히 모바일에서는 패널이 지도를 가리거나 터치 영역이 겹치는 문제를 고려해야 했습니다.

데스크톱은 기능별 사이드바와 상세 패널로, 모바일은 하단 내비게이션과 높이를 조절하는 패널로 구성했습니다. 길찾기에는 승차·하차·환승 마커를 사용하고, 코스에는 방문 순서와 흐름을 나타내는 화살표를 적용했습니다. 화면을 바꾸어도 길찾기 결과를 재사용할 수 있게 해 반복 탐색의 흐름도 유지했습니다.

나만의 코스는 긴 입력 폼을 단계별 선택으로 나누고, 최종 확인 단계에서 선택 조건을 다시 보여줍니다. 생성 중에는 진행 상태를, 완료 후에는 지도와 장소별 카드로 결과를 전달합니다.

### 3. AI가 어떤 정보를 전달해야 하는지 정의하기

단순히 장소 소개를 요청하면 일반적인 설명이 반복되거나, 제공하지 않은 사실이 답변에 섞일 수 있습니다. 장소와 문화행사에 같은 설명 규칙을 적용하는 것도 적절하지 않았습니다.

프롬프트에 검증된 장소 설명, 코스별 팁, 실제 혼잡도·예보, 날씨와 행사를 넣고 **소개·핵심 경험·방문 팁·추천 시간·혼잡 회피 요령**으로 출력 항목을 나눴습니다. 장소와 행사의 설명 규칙도 구분했습니다.

날씨는 실제로 조회됐을 때만 언급하고, 예보에 없는 시간대의 혼잡도는 추측하지 않도록 지시했습니다. 현재 상황 문구와 행사 정보는 서버가 조회한 데이터로 결합합니다. JSON 스키마와 파싱 처리는 응답을 일정한 카드 구조로 표시하는 데 사용합니다. 이러한 규칙은 근거 없는 생성을 줄이기 위한 설계입니다.

### 4. 지도 경로의 정확도와 반복 계산 부담 줄이기

장소 좌표를 연결하는 것만으로 실제 이동 가능한 동선을 표현하기는 어렵습니다. 공개 라우팅 응답에는 보행 동선과 맞지 않는 차량 도로 우회가 포함될 수 있어, API 결과를 그대로 그리는 방식에도 한계가 있었습니다.

- **코스 경로 사전 계산**: 테마 코스의 인접 장소 사이 경로를 JSON으로 저장합니다. 저장된 구간은 화면에서 좌표를 읽어 그리므로 같은 경로를 매번 요청하지 않습니다.
- **비정상 우회 필터**: 경로 길이가 `직선거리 × 2.5 + 0.6km`를 넘으면 사용하지 않도록 했습니다. 이 기준은 우회 응답을 거르는 휴리스틱입니다.
- **개발용 경로 편집기**: 자동 경로가 맞지 않는 구간을 직접 수정하고, 수동 편집한 코스는 사전 계산 스크립트가 덮어쓰지 않도록 보호했습니다.
- **구간 재사용**: 장소쌍을 기준으로 저장한 경로를 다른 코스에서도 조회할 수 있게 했습니다. 재사용 전에는 양 끝점이 요청 장소에서 50m 이내인지 확인하고 진행 방향을 맞춥니다.

경로 표시는 **코스별 저장 경로 → 장소쌍 저장 경로 → 실시간 경로 조회 → 직선 연결** 순서로 대체합니다. 마지막 직선 연결은 상세 보행 경로가 아닌 장소 간 연결 표시입니다.

관련 구현: [사전 계산 스크립트](scripts/precompute-routes.mts) · [구간 재사용](src/lib/segmentLibrary.ts) · [도보 경로 필터](src/app/api/transit/walk/route.ts) · [지도 표시](src/components/map/MapView.tsx)

### 5. 사진 출처와 이미지 누락 상황 함께 고려하기

장소와 관광 코스를 소개하는 사진은 직접 촬영한 이미지, 서울시 관광 관련 기관의 제공 이미지, 무료 이미지 사이트에서 확보했습니다. 사진을 고를 때는 장소를 잘 보여주는지와 함께 출처·이용 조건을 확인하는 작업이 필요했습니다.

화면에서는 사진 교체나 로딩 실패가 코스 탐색을 막지 않도록 이미지와 기본 배경을 분리했습니다. 코스 사진을 불러오지 못하면 테마 배경을 표시하고, AI가 새로 만든 코스는 목적에 따른 색상으로 표현합니다. 무료 제공 여부와 별개로 개별 사진의 이용 조건을 기준으로 관리해야 하는 콘텐츠라는 점도 고려했습니다.

### 6. AI 운영 비용을 고려한 검색 유입 구조 만들기

AI 기능이 있는 프로덕트는 사용량에 따라 LLM 호출 비용과 서버 운영 비용이 발생합니다. 명확한 수익 모델이 자리 잡기 전에는 사용자가 늘어나는 것이 서비스 검증의 기회인 동시에, 제공자가 부담해야 할 비용의 증가로 이어질 수 있습니다. 여기에 사용자 확보를 위한 광고비까지 더하면 유입과 이용 양쪽에서 지출이 발생하기 때문에, 제한된 예산으로 서비스를 계속 운영할 방법이 필요했습니다.

서울로가 검색 유입을 우선한 이유도 여기에 있습니다. 별도의 홍보비를 지속적으로 집행하기 어려운 상황에서, 이미 서울의 장소와 여행 코스를 찾고 있는 사람이 서비스를 발견하고 필요한 기능을 이용하도록 연결하고자 했습니다. 이를 위해 **기존에 확보한 명소·코스 콘텐츠를 검색 가능한 페이지로 확장**했습니다.

지도 중심 화면과 별도로 `/spots`, `/courses` 및 개별 상세 페이지를 추가하고, 기존 데이터를 재사용해 서버에서 내용을 렌더링했습니다. 페이지별 메타데이터·대표 이미지·구조화 데이터·사이트맵도 연결했습니다. 예를 들어 경복궁을 찾는 사람은 명소 소개로, 특정 테마의 여행을 찾는 사람은 코스 소개로 들어와 지도 탐색과 AI 기능까지 이어갈 수 있도록 구성했습니다.

명소 소개와 추천 관광 코스는 준비된 콘텐츠로 제공하므로, 사용자가 정보를 읽는 단계마다 새로운 LLM 응답을 생성할 필요도 없습니다. 맞춤 안내나 일정이 필요할 때 AI 기능으로 이어지게 하고, AI 장소 안내 캐시와 브라우저 기준 코스 생성 횟수 제한을 함께 적용했습니다.

**SEO는 사용자 확보에 드는 추가 지출을 줄이기 위한 선택이며, AI 실행 비용은 캐시·콘텐츠 재사용·이용 횟수 관리로 함께 다루었습니다.** 검색 노출을 위한 개발·콘텐츠 관리 비용은 필요하지만, 방문자를 확보할 때마다 광고비를 지출하는 구조에 대한 의존을 줄이고자 했습니다. GA4에는 코스 생성 성공·실패와 주요 화면 이용 이벤트를 추가해, 유입 이후의 실제 이용 흐름도 확인할 수 있도록 했습니다.

---

## 폴더 구조

```text
src/
  app/
    page.tsx                 지도 서비스 진입점
    api/                     공공데이터·교통·AI API와 코스 생성 중계
    (content)/               명소·코스 목록과 상세, 개인정보처리방침
    dev/route-editor/        개발 환경 전용 코스·경로 편집기
    sitemap.ts · robots.ts   검색엔진 관련 설정
  components/
    map/                     지도·경로와 코스 상세 패널
    sidebar/                 검색·테마 코스·나만의 코스·혼잡도·길찾기
    mobile/                  모바일 내비게이션과 드래그 패널
    game/                    장소·AI 안내·코스 장소 카드
    analytics/               GA4 스크립트
  data/                      테마 코스·타입·카테고리와 철도 형상
  hooks/                     코스 보관·생성 횟수·화면 크기 상태
  i18n/                      한·영 UI 문구·장소명·코스 설명
  lib/                       AI 호출·응답 변환·경로 계산·SEO·계측
  types/                     장소·AI 응답 관련 타입

public/
  icons/                     서울로 로고와 UI 아이콘
  data/                      서울 명소 데이터
  spots/                     명소 이미지
  courses/heroes/            코스별 대표 이미지
  courses/routes/            사전 계산·편집한 코스 경로

scripts/
  precompute-routes.mts     테마 코스 경로 사전 계산
  bench-tsp.mts             동선 최적화 계산 점검
  generate-course-en.mts    코스 영문 데이터 생성
```

---

## 빠른 시작

### 1. 설치

Next.js 실행에는 Node.js 20.9 이상이 필요합니다. 경로 사전 계산 스크립트까지 실행하려면 TypeScript 타입 제거 실행을 지원하는 Node.js 환경을 사용하세요.

```bash
git clone https://github.com/seoulbidata/strangemap.git
cd strangemap
npm ci
touch .env.local
```

### 2. 환경변수 설정

`.env.local`에 사용할 기능의 키를 설정합니다. 아래 표는 현재 코드에서 읽는 주요 변수입니다.

| 변수 | 용도 |
|---|---|
| `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID` | 브라우저 네이버 지도 SDK |
| `SEOUL_API_KEY` | 서울시 혼잡도·문화행사·도시데이터 |
| `OPENROUTER_API_KEY` / `OPENROUTER_MODEL` | AI 장소 안내·추천의 OpenRouter 호출 / 모델 선택 |
| `GEMINI_API_KEY` / `GEMINI_MODEL` | OpenRouter 키가 없을 때 사용할 Gemini 직접 호출 / 모델 선택 |
| `AI_SERVER_URL` | 나만의 코스 AI 서버 주소. 로컬 예: `http://localhost:8800` |
| `AI_SERVER_TOKEN` | AI 서버와 공유하는 내부 인증 토큰 |
| `NAVER_CLIENT_ID` / `NAVER_CLIENT_SECRET` | 서버의 네이버 주소 좌표 변환 |
| `NAVER_LOCAL_CLIENT_ID` / `NAVER_LOCAL_CLIENT_SECRET` | 네이버 지역 검색 |
| `SEOUL_TRANSIT_ROUTE_KEY` | 대중교통 경로와 버스 노선 조회 |
| `SEOUL_BUS_REALTIME_KEY` / `ROUTE_CONGESTION_KEY` | 버스 실시간 정보 / 노선 혼잡도 |
| `SEOUL_SUBWAY_SEARCH_KEY` / `SEOUL_SUBWAY_MASTER_KEY` | 지하철역 검색과 역 정보 |
| `SEOUL_SUBWAY_ARRIVAL_KEY` / `SEOUL_SUBWAY_POSITION_KEY` / `SEOUL_SUBWAY_CONFUSION_KEY` | 지하철 도착 / 위치 / 혼잡도 |
| `NEXT_PUBLIC_SITE_URL` | 배포 도메인과 SEO URL. 서비스 주소: `https://seoulro.site` |
| `NEXT_PUBLIC_GA_ID` | 선택: GA4 측정 ID |
| `FEEDBACK_WEBAPP_URL` / `FEEDBACK_SHARED_SECRET` | 선택: 사용자 피드백 수집 연동 |

사용할 기능에 맞춰 발급받은 키를 `.env.local`에 추가합니다. 나만의 코스 기능을 사용하려면 [lewisai 실행 안내](https://github.com/seoddhh/lewisai#빠른-시작)에 따라 AI 서버를 별도로 실행하고 `AI_SERVER_URL`을 설정해야 합니다.

### 3. 실행

```bash
npm run dev
```

[localhost:3000](http://localhost:3000)에서 확인할 수 있습니다. 개발 모드의 [경로 편집기](http://localhost:3000/dev/route-editor)에서는 테마 코스와 구간 경로를 편집할 수 있습니다.

```bash
npm run lint    # 코드 린트
npm run build   # 프로덕션 빌드
npm run start   # 빌드 결과 실행
```

코스 좌표를 변경하고 자동 경로를 다시 계산할 때는 다음 명령을 사용합니다. 외부 라우팅 API를 호출하고 `public/courses/routes/`의 자동 생성 파일을 갱신합니다. 수동 편집 경로는 유지합니다.

```bash
npm run precompute:routes
```

---

## 운영 현황 · 개선 계획

추후 작성.
