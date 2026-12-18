/** 방문 정보를 비교해 여행 계획을 세울 수 있도록 주요 명소끼리 연결한다. */
interface VisitGuide {
  title: string;
  tip: string;
  spots: string[];
  courses?: string[];
}

export const SPOT_GUIDES: Record<string, VisitGuide> = {
  "jamsu-bridge": {
    title: "잠수교 위치·가는 법·한강 야경 명소",
    tip: "강남 쪽에서 출발한다면 고속터미널역, 강북 쪽이라면 서빙고역에서 접근할 수 있습니다. 반포대교 아래에서 달빛무지개분수를 함께 보려면 분수 운영 일정도 확인하세요.",
    spots: ["banpo-bridge-moonlight-rainbow-fountain", "sebitseom-some-sevit", "ichon-hangang-park"],
    courses: ["hangang-night", "hangang-bus-course"],
  },
  "mapo-bridge": {
    title: "마포대교 위치·가는 법·여의도 한강 산책",
    tip: "마포대교 북단은 마포역, 남단은 여의나루역에서 가까운 쪽으로 접근하세요. 여의도에서 한강을 산책할 계획이라면 물빛광장의 이용 안내를 함께 확인하면 좋습니다.",
    spots: ["yeouido-hangang-park-water-light-square", "seoul-battleship-park", "seonyudo-park"],
    courses: ["hangang-night"],
  },
  "seoul-botanic-park": {
    title: "서울식물원 입장료·온실·운영시간·가는 법",
    tip: "온실과 주제정원을 방문하려면 유료 주제원 운영시간을 확인하세요. 야외 산책을 원한다면 마곡나루역에서 무료로 이용할 수 있는 열린숲으로 진입할 수 있습니다.",
    spots: ["seonyudo-park", "haneul-park-world-cup-park", "oil-tank-culture-park"],
  },
  "banpo-bridge-moonlight-rainbow-fountain": {
    title: "반포대교 달빛무지개분수 시간·가는 법·한강 야경",
    tip: "분수를 보기 위해서는 계절별 운영 시간표를 먼저 확인하세요. 고속터미널역에서 한강 쪽으로 이동한 뒤 잠수교와 세빛섬을 함께 둘러볼 수 있습니다.",
    spots: ["jamsu-bridge", "sebitseom-some-sevit"],
    courses: ["hangang-night"],
  },
  "gyeongbokgung-palace": {
    title: "경복궁 입장료·운영시간·지하철 가는 법",
    tip: "월별 폐장 시간이 다르므로 방문 날짜의 운영시간을 먼저 확인하세요. 한복을 입고 방문한다면 무료 관람 조건도 공식 홈페이지에서 확인하는 것이 좋습니다. 관람 후 광화문광장이나 북촌을 둘러보세요.",
    spots: ["gwanghwamun-square", "bukchon-6th-scenic-view", "changgyeonggung-palace", "changdeokgung-palace"],
    courses: ["palace-trail", "bukchon-walk"],
  },
  "namsan-seoul-tower": {
    title: "남산서울타워 가는 법·이용요금·서울 야경",
    tip: "남산공원 자체는 입장료가 없지만 전망대 등 시설에는 별도 요금이 있습니다. 승용차 통행이 제한되는 만큼 대중교통과 남산순환버스 안내를 확인하고 야경을 보려면 방문 시간에 여유를 두세요.",
    spots: ["baekbeom-square-namsan-park", "sowol-ro", "seoullo-7017"],
    courses: ["namsan-downtown"],
  },
  "seoul-forest": {
    title: "서울숲 가는 법·입장료·성수동 산책",
    tip: "수인분당선 서울숲역과 지하철 2호선 뚝섬역 중 출발지에 가까운 노선을 선택하세요. 공원 산책 후 성수동 카페거리를 방문하거나 뚝섬공원으로 나들이를 이어갈 수 있습니다.",
    spots: ["ttukseom-park", "seongsu-bridge"],
    courses: ["seongsu-vibe"],
  },
  "cheonggyecheon-stream": {
    title: "청계천 산책 코스·가는 법·서울 야경",
    tip: "광화문역이나 시청역에서 산책을 시작할 수 있습니다. 비가 오거나 강우가 예보된 날에는 출입이 통제될 수 있으므로 방문 전에 안내를 확인하세요. 모전교와 청계광장 주변은 사진 촬영 지점으로도 활용할 수 있습니다.",
    spots: ["gwanghwamun-square", "deoksugung-stonewall-walkway", "sungnyemun-gate-namdaemun"],
    courses: ["cheonggyecheon-running", "palace-trail"],
  },
  "seokchon-lake-songpanaru-park": {
    title: "석촌호수 가는 법·동호 서호 산책·입장료",
    tip: "잠실역 2번 출구는 동호 방향, 3번 출구는 서호 방향입니다. 산책할 호수를 먼저 정하고 이동하면 지하철 출구를 선택하기 쉽습니다.",
    spots: ["ttukseom-park", "gwangjingyo-8th-avenue"],
  },
  "yeouido-hangang-park-water-light-square": {
    title: "여의도한강공원 물빛광장 위치·가는 법·무료 나들이",
    tip: "5호선 여의나루역 1번 또는 2번 출구에서 접근할 수 있습니다. 한강을 따라 걷거나 마포대교 주변을 둘러보려면 지도에서 혼잡도를 확인한 뒤 일정을 정하세요.",
    spots: ["mapo-bridge", "seonyudo-park", "ichon-hangang-park"],
    courses: ["hangang-night", "hangang-bus-course"],
  },
};
