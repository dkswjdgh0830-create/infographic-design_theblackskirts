window.JOURNAL = {
 "meta": {
  "title": "검정치마 저널",
  "version": 4
 },
 "page": {
  "bg": "#0b0b0b",
  "fg": "#f2f0ea",
  "col": 680,
  "gap": 56
 },
 "styles": {
  "title": {
   "font": "Noto Serif KR",
   "size": 112,
   "weight": "900",
   "lineHeight": 1.14,
   "letterSpacing": -0.03,
   "align": "center"
  },
  "subtitle": {
   "font": "Noto Serif KR",
   "size": 44,
   "weight": "700",
   "lineHeight": 1.3,
   "letterSpacing": -0.02,
   "align": "left"
  },
  "body": {
   "font": "Noto Serif KR",
   "size": 20,
   "weight": "400",
   "lineHeight": 1.95,
   "letterSpacing": -0.005,
   "align": "left"
  },
  "quote": {
   "font": "Noto Serif KR",
   "size": 32,
   "weight": "700",
   "lineHeight": 1.55,
   "letterSpacing": -0.01,
   "align": "left"
  },
  "caption": {
   "size": 14,
   "weight": "400",
   "lineHeight": 1.7,
   "letterSpacing": 0,
   "align": "left"
  }
 },
 "fonts": [
  {
   "name": "Noto Serif KR",
   "css": "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;700;900&display=swap"
  }
 ],
 "phases": [
  "화두",
  "열광하는 이유",
  "그런 가사를 쓰게 된 이유"
 ],
 "blocks": [
  {
   "id": "1-01",
   "phase": 1,
   "type": "hero",
   "text": "검정치마, 사람들은 왜 그에게 열망하는가",
   "ph": "저널 제목 자리. 배경 이미지와 효과는 에딧 패널에서 조절",
   "style": {
    "size": 64,
    "lineHeight": 1.28
   },
   "src": "검정치마 저널 이미지/메인타이틀 이미지_web.jpg"
  },
  {
   "id": "1-02",
   "phase": 1,
   "type": "intro",
   "text": "",
   "ph": "도입부. A안과 B안 가운데 고른 안이 보기 모드에 나옴",
   "style": {
    "size": 21,
    "lineHeight": 1.85,
    "align": "center"
   },
   "data": {
    "variant": "A",
    "fade": 0.3,
    "A": {
     "title": "TEEN TROUBLES",
     "start": "2022-09-15",
     "perfMonth": "2025-05",
     "hotGap": 1,
     "len": {
      "cover": 1.5,
      "gap": 3,
      "stop": 1.5,
      "zoom": 3
     },
     "s1": "검정치마의 마지막 정규 앨범 『TEEN TROUBLES』는 2022년 9월 15일에 나왔다.",
     "perf": "장충체육관 단독 공연",
     "s3": "그 뒤로 4년이 넘는 시간이 지났지만 다음 앨범이 언제 나올지는 아직 아무도 모른다.",
     "s4a": "그에게는 처음 있는 일이 아니어서, 두 번째 앨범과 세 번째 앨범 사이에는 5년 10개월이 걸렸다.",
     "s4b": "데뷔한 지 18년이 된 가수가 그동안 낸 정규 앨범은 다섯 장이다.",
     "albums": [
      {
       "date": "2008-11",
       "label": "201"
      },
      {
       "date": "2011-07",
       "label": "Don't You Worry Baby (I'm Only Swimming)"
      },
      {
       "date": "2017-05",
       "label": "TEAM BABY"
      },
      {
       "date": "2019-02",
       "label": "THIRSTY"
      },
      {
       "date": "2022-09",
       "label": "TEEN TROUBLES"
      }
     ]
    },
    "B": {
     "len": {
      "screen": 1.5
     },
     "s1": "2025년 5월 11일, 검정치마는 장충체육관에서 엿새에 걸친 단독 공연 「LAST CHANCE TO COME BACK HOME」의 마지막 무대를 마쳤다.",
     "s2": "그 뒤로 1년 반이 넘도록 그는 단독 공연을 열지 않았고 새 앨범도 내지 않았으며, 이따금 인스타그램에 사진을 올릴 뿐이었다.",
     "s3": "마지막 정규 앨범이 나온 것은 그보다 한참 전인 2022년 9월이고, 새 앨범이 없는 시간은 이제 4년을 넘겼다.",
     "s4": "데뷔한 지 18년이 된 가수가 그동안 낸 정규 앨범은 다섯 장이다."
    }
   }
  },
  {
   "id": "1-05",
   "phase": 1,
   "type": "chart",
   "pin": 1,
   "text": "",
   "ph": "활동 주기 비교 그래프. 데이터는 journal.js의 datasets.cycle",
   "data": {
    "kind": "cycle",
    "set": "cycle"
   }
  },
  {
   "id": "1-06",
   "phase": 1,
   "type": "body",
   "text": "",
   "ph": "간격 그래프 해설. 가장 긴 공백 6년, 지금 공백 4년째"
  },
  {
   "id": "1-07",
   "phase": 1,
   "type": "interaction",
   "text": "",
   "ph": "예측 인터랙션. 문구는 journal.js의 이 블록 data에 있는 초안",
   "data": {
    "kind": "predict",
    "set": "search",
    "year": 3,
    "draft": true,
    "prompt": "음반을 낸 해의 검색 관심을 100이라고 하자. 새 음반 없이 3년째가 되면, 검정치마는 얼마가 됐을까?",
    "button": "실제 값 보기"
   }
  },
  {
   "id": "1-08",
   "phase": 1,
   "type": "chart",
   "pin": 2,
   "text": "",
   "ph": "12팀 공백기 검색 관심 그래프. 데이터는 journal.js의 datasets.search",
   "data": {
    "kind": "search",
    "set": "search"
   }
  },
  {
   "id": "1-09",
   "phase": 1,
   "type": "body",
   "text": "",
   "ph": "그래프 해설. 공백기에 100을 넘은 팀은 검정치마뿐. 아이돌 평균, 다른 인디 평균과의 차이"
  },
  {
   "id": "1-10",
   "phase": 1,
   "type": "caption",
   "text": "",
   "ph": "한계 자리. 2017년 음반 뒤에는 61까지 하락, 3년차에는 공연 9회, 검색량만 잼, 일부 발매일 재확인 필요 (숨기지 않음)"
  },
  {
   "id": "1-11",
   "phase": 1,
   "type": "subtitle",
   "text": "",
   "ph": "칭호 소제목 자리. 인용형 권장"
  },
  {
   "id": "1-12",
   "phase": 1,
   "type": "body",
   "text": "",
   "ph": "칭호 묶음. 교주, \"일해라 조휴일\", 게으른 천재 (이 저널이 붙인 이름임을 밝힘)"
  },
  {
   "id": "1-13",
   "phase": 1,
   "type": "image",
   "text": "",
   "ph": "이미지 자리. 2016년 소속사 영입 게시 이미지 (\"일했다! 조휴일!\")"
  },
  {
   "id": "1-14",
   "phase": 1,
   "type": "quote",
   "text": "",
   "ph": "인용 자리. 교주 호칭에 대해 그가 한 말 (2025 하입비스트)"
  },
  {
   "id": "1-15",
   "phase": 1,
   "type": "question",
   "text": "사람들은 검정치마에\n왜 이렇게 열광할까?",
   "ph": "화두 질문 자리. 한 화면 크게"
  },
  {
   "id": "2-01",
   "phase": 2,
   "type": "divider",
   "text": "열광하는 이유",
   "ph": "2페이즈 표지 자리"
  },
  {
   "id": "2-02",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "들어가는 문단. 일대기를 따라가며 평가와 팬층이 어떻게 생겼는지 본다는 안내"
  },
  {
   "id": "2-03",
   "phase": 2,
   "type": "timeline",
   "pin": 12,
   "text": "",
   "ph": "연대기. 데이터는 journal.js의 이 블록 data에 있음 (핸드오프 6번 연표)",
   "data": {
    "start": "2004-01",
    "end": "now",
    "events": [
     {
      "date": "2004-06",
      "show": "2004",
      "label": "뉴욕에서 3인조 펑크 밴드 결성",
      "approx": true
     },
     {
      "date": "2006-06",
      "show": "2006",
      "label": "1인 프로젝트 검정치마로",
      "approx": true
     },
     {
      "date": "2007-06",
      "show": "2007",
      "label": "쌈지 사운드페스티벌 숨은 고수 탈락, 바로 미국으로",
      "approx": true
     },
     {
      "date": "2008-11",
      "album": true,
      "regular": true,
      "label": "201"
     },
     {
      "date": "2009-06",
      "show": "2009",
      "label": "비공식 데모 음반",
      "approx": true
     },
     {
      "date": "2010-03",
      "label": "한국대중음악상 최우수 모던록 음반"
     },
     {
      "date": "2010-04",
      "show": "2010 봄",
      "label": "1집 멤버들과 헤어지고 소속사를 나옴",
      "approx": true
     },
     {
      "date": "2011-07",
      "album": true,
      "regular": true,
      "label": "Don't You Worry Baby (I'm Only Swimming)"
     },
     {
      "date": "2011-11",
      "show": "2011",
      "label": "한국으로 영구 귀국",
      "approx": true
     },
     {
      "date": "2015-04",
      "label": "싱글 Hollywood"
     },
     {
      "date": "2016-01",
      "label": "하이그라운드와 계약, 싱글 EVERYTHING"
     },
     {
      "date": "2016-06",
      "show": "2016",
      "label": "드라마 OST 기다린 만큼, 더",
      "approx": true
     },
     {
      "date": "2017-05",
      "album": true,
      "regular": true,
      "label": "TEAM BABY"
     },
     {
      "date": "2018-06",
      "show": "2018",
      "label": "자기 회사 도기리치 설립",
      "approx": true
     },
     {
      "date": "2019-02",
      "album": true,
      "regular": true,
      "label": "THIRSTY"
     },
     {
      "date": "2020-03",
      "show": "2020",
      "label": "한국대중음악상 최우수 모던록 음반",
      "approx": true
     },
     {
      "date": "2021-04",
      "album": true,
      "regular": false,
      "label": "Good Luck To You, Girl Scout! (EP)"
     },
     {
      "date": "2022-09",
      "album": true,
      "regular": true,
      "label": "TEEN TROUBLES"
     },
     {
      "date": "2023-03",
      "show": "2023",
      "label": "한국대중음악상 최우수 모던록 음반",
      "approx": true
     },
     {
      "date": "2025-03",
      "show": "2025.3~5",
      "label": "2년 만의 공연 SONGS TO BRING YOU HOME"
     }
    ]
   }
  },
  {
   "id": "2-04",
   "phase": 2,
   "type": "subtitle",
   "text": "",
   "ph": "첫 시기 소제목. 『201』 시절 (2008~2011)",
   "at": [
    "2008-03",
    "2012-03"
   ],
   "t": "2008-11"
  },
  {
   "id": "2-05",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "지하실 녹음, 인디 음반 2만 장, 한국대중음악상. 처음 생긴 평가",
   "at": [
    "2008-03",
    "2012-03"
   ],
   "t": "2008-11"
  },
  {
   "id": "2-06",
   "phase": 2,
   "type": "quote",
   "text": "",
   "ph": "리스너 인용 자리. 평론 (코리아중앙데일리 2011, 엉뚱한 가사와 귀에 감기는 멜로디)",
   "at": [
    "2008-03",
    "2012-03"
   ],
   "t": "2011-07"
  },
  {
   "id": "2-07",
   "phase": 2,
   "type": "quote",
   "text": "",
   "ph": "팬 인터뷰 인용 자리. 『201』 시절 입문자. 인터뷰 뒤 채움",
   "at": [
    "2008-03",
    "2012-03"
   ],
   "t": "2011-07"
  },
  {
   "id": "2-08",
   "phase": 2,
   "type": "subtitle",
   "text": "",
   "ph": "두 번째 시기 소제목. EVERYTHING, TEAM BABY, OST 시절 (2015~2017)",
   "at": [
    "2014-09",
    "2017-11"
   ],
   "t": "2014-06"
  },
  {
   "id": "2-09",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "4년 공백 뒤 복귀, OST로 넓어진 팬층",
   "at": [
    "2014-09",
    "2017-11"
   ],
   "t": "2015-04"
  },
  {
   "id": "2-10",
   "phase": 2,
   "type": "quote",
   "text": "",
   "ph": "리스너 인용 자리. 「내 고향 서울엔」을 자기 삶에 맞춰 듣는 사례 (기자협회보 2016)",
   "at": [
    "2014-09",
    "2017-11"
   ],
   "t": "2016-06"
  },
  {
   "id": "2-11",
   "phase": 2,
   "type": "quote",
   "text": "",
   "ph": "팬 인터뷰 인용 자리. 이 시기 입문자. 인터뷰 뒤 채움",
   "at": [
    "2014-09",
    "2017-11"
   ],
   "t": "2017-05"
  },
  {
   "id": "2-12",
   "phase": 2,
   "type": "subtitle",
   "text": "",
   "ph": "세 번째 시기 소제목. 2019년 이후",
   "at": [
    "2018-01",
    "now"
   ],
   "t": "2019-02"
  },
  {
   "id": "2-13",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "THIRSTY, TEEN TROUBLES, 공백, 2025년 공연",
   "at": [
    "2018-01",
    "now"
   ],
   "t": "2022-09"
  },
  {
   "id": "2-14",
   "phase": 2,
   "type": "quote",
   "text": "",
   "ph": "팬 인터뷰 인용 자리. 2022년 이후 입문자. 인터뷰 뒤 채움",
   "at": [
    "2018-01",
    "now"
   ],
   "t": "2022-09"
  },
  {
   "id": "2-15",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "장면 자리. 「어린양」 전주의 \"조휴일 사랑해\". 쓴 사람과 듣는 사람이 만나는 순간",
   "at": [
    "2024-06",
    "now"
   ],
   "t": "2025-03"
  },
  {
   "id": "2-16",
   "phase": 2,
   "type": "chart",
   "text": "",
   "ph": "그래프 자리. 인터뷰 종합. 5명이 꼽은 이유와 겹친 수 (4명 이상이면 경향)"
  },
  {
   "id": "2-17",
   "phase": 2,
   "type": "body",
   "text": "",
   "ph": "결론 자리. 이유 가운데 하나로 \"가사\"를 끌어내고 3페이즈로 넘김"
  },
  {
   "id": "3-01",
   "phase": 3,
   "type": "divider",
   "text": "그런 가사를\n쓰게 된 이유",
   "ph": "3페이즈 표지 자리"
  },
  {
   "id": "3-02",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "솔직함의 어긋남. 듣는 사람은 \"솔직하다\"고 말하는데 그가 한 말은 시기마다 달랐다"
  },
  {
   "id": "3-03",
   "phase": 3,
   "type": "chart",
   "text": "",
   "ph": "그래프 자리. 가사와 삶의 거리 변화 한 줄. 의식 안 함 → 직접 연결 → 연결 부정 → 허구 선언 → 남의 이야기 → 자전 선언"
  },
  {
   "id": "3-A1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『201』, 2008.11, 거리 라벨 \"가사를 의식 안 함\""
  },
  {
   "id": "3-A5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. 201의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "A"
   }
  },
  {
   "id": "3-A2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 미국 집 지하실 녹음, 2007년 오디션 탈락 뒤 미국으로, 12세에 이주해 한국 음악을 거의 듣지 않고 자람"
  },
  {
   "id": "3-A3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 1집 노랫말은 멜로디를 싣는 도구였다, 가사에 주목한 게 의외였다 (2011). 발화 동사 붙임"
  },
  {
   "id": "3-A4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-A6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-B1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『Don't You Worry Baby (I'm Only Swimming)』, 2011.7.13, 거리 라벨 \"직접 연결\""
  },
  {
   "id": "3-B5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. Don't You Worry Baby (I'm Only Swimming)의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "B"
   }
  },
  {
   "id": "3-B2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 2010년 봄 1집 멤버들과 헤어지고 소속사를 나옴, 미국으로 돌아감, 값싼 클래식 기타로 2주 만에 곡을 씀"
  },
  {
   "id": "3-B3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 검정치마라는 배의 선장, 2009년의 항해일지. 이번엔 노랫말이 중심 (2011). 발화 동사 붙임"
  },
  {
   "id": "3-B4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-B6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-C1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『TEAM BABY』, 2017.5.30, 거리 라벨 \"연결을 부정\""
  },
  {
   "id": "3-C5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. TEAM BABY의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "C"
   }
  },
  {
   "id": "3-C2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 2016년 하이그라운드와 계약, 커버는 부모님 결혼사진, 6년 만의 정규 (결혼 시기는 미확인)"
  },
  {
   "id": "3-C3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 결혼 때문에 달라진 게 아니다, 사랑 자체를 찬양했다, 가사 칭찬이 조금 스트레스였다 (2017 엘르). 발화 동사 붙임"
  },
  {
   "id": "3-C4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-C6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-D1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『THIRSTY』, 2019.2.12, 거리 라벨 \"허구라고 선언\""
  },
  {
   "id": "3-D5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. THIRSTY의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "D"
   }
  },
  {
   "id": "3-D2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 2018년 하이그라운드를 떠나 자기 회사 도기리치 설립, 강박을 덜려고 5분 만에 만든 곡을 내놓음"
  },
  {
   "id": "3-D3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 뻔뻔하고 그로테스크한 앨범, 전부 지어낸 얘기라고 해도 아무도 모른다 (앨범 소개문). 발화 동사 붙임"
  },
  {
   "id": "3-D4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-D6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-E1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『Good Luck To You, Girl Scout!』 (EP), 2021.4.30, 거리 라벨 \"남의 이야기\""
  },
  {
   "id": "3-E5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. Good Luck To You, Girl Scout!의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "E"
   }
  },
  {
   "id": "3-E2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 코로나 격리 기간, 집에서 혼자 만든 음반, 전곡 영어"
  },
  {
   "id": "3-E3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 격리 기간 연인에게 차인 주변 친구들에게서 영감을 받았다 (2021 뉴스토마토). 발화 동사 붙임"
  },
  {
   "id": "3-E4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-E6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-F1",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "앨범 소제목. 『TEEN TROUBLES』, 2022.9.15, 거리 라벨 \"자전적이라고 선언\""
  },
  {
   "id": "3-F5",
   "phase": 3,
   "type": "chart",
   "pin": 4,
   "text": "",
   "ph": "앨범 장면. TEEN TROUBLES의 감정악보 수치 (journal.js의 datasets.albums). 커버는 에딧 패널에서 넣음",
   "data": {
    "kind": "album",
    "set": "albums",
    "key": "F"
   }
  },
  {
   "id": "3-F2",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "그 시기의 삶 (확인된 사실만). 1999년, 17살, 뉴저지의 여름이 소재. 단편영화를 함께 공개"
  },
  {
   "id": "3-F3",
   "phase": 3,
   "type": "quote",
   "text": "",
   "ph": "그가 한 말 자리. 1999년도로 보내는 러브레터, 지나고 보니 평범한 건 하나도 없었다 (앨범 소개문). 발화 동사 붙임"
  },
  {
   "id": "3-F4",
   "phase": 3,
   "type": "lyrics",
   "text": "",
   "ph": "가사 자리. 사용자가 직접 넣음"
  },
  {
   "id": "3-F6",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "해석 자리. \"그래서 이런 가사가 나온 건 아닐까\" 주장. 사용자가 자기 말로 씀 (핸드오프 5번 표 참고)"
  },
  {
   "id": "3-90",
   "phase": 3,
   "type": "subtitle",
   "text": "",
   "ph": "두 시점 소제목 자리"
  },
  {
   "id": "3-91",
   "phase": 3,
   "type": "interaction",
   "text": "",
   "ph": "인터랙션 자리. 두 시점 나란히 보기. 한쪽은 \"그는 이렇게 말했다\", 다른 쪽은 \"듣는 사람은 이렇게 들었다\""
  },
  {
   "id": "3-92",
   "phase": 3,
   "type": "body",
   "text": "",
   "ph": "맺음 자리. 주장과 결론. 사용자가 직접 씀"
  },
  {
   "id": "3-98",
   "phase": 3,
   "type": "caption",
   "text": "",
   "ph": "데이터 수집 방법과 한계 모음 자리"
  },
  {
   "id": "3-99",
   "phase": 3,
   "type": "caption",
   "text": "",
   "ph": "출처 자리. 본문에는 넣지 않고 여기에만 모음 (핸드오프 12번)"
  }
 ],
 "datasets": {
  "search": {
   "focus": "검정치마",
   "xLabels": [
    "발매한 해",
    "2년차",
    "3년차",
    "4년차"
   ],
   "note": "구글 트렌드, 대한민국, 월별. 음반을 낸 달부터 12개월 평균을 100으로 두었다. 속이 빈 점은 1년을 다 채우지 못한 값, 선이 끊긴 팀은 그 뒤 새 음반을 냈다.",
   "teams": [
    {
     "name": "검정치마",
     "cat": "indie",
     "last": "2022-09",
     "v": [
      74,
      116,
      104
     ]
    },
    {
     "name": "잔나비",
     "cat": "indie",
     "last": "2022-05",
     "v": [
      56,
      71,
      null
     ]
    },
    {
     "name": "혁오",
     "cat": "indie",
     "last": "2020-01",
     "v": [
      68,
      87,
      69
     ]
    },
    {
     "name": "새소년",
     "cat": "indie",
     "last": "2020-02",
     "v": [
      82,
      77,
      70
     ]
    },
    {
     "name": "방탄소년단",
     "cat": "idol",
     "last": "2022-06",
     "v": [
      49,
      29,
      46
     ],
     "partial": [
      null,
      null,
      "9개월"
     ]
    },
    {
     "name": "BLACKPINK",
     "cat": "idol",
     "last": "2022-09",
     "v": [
      54,
      53,
      null
     ]
    },
    {
     "name": "소녀시대",
     "cat": "idol",
     "last": "2022-08",
     "v": [
      56,
      60,
      75
     ]
    },
    {
     "name": "GOT7",
     "cat": "idol",
     "last": "2022-05",
     "v": [
      48,
      44,
      null
     ],
     "partial": [
      null,
      "8개월",
      null
     ]
    },
    {
     "name": "위너",
     "cat": "idol",
     "last": "2022-07",
     "v": [
      52,
      57,
      51
     ]
    },
    {
     "name": "마마무",
     "cat": "idol",
     "last": "2022-10",
     "v": [
      45,
      40,
      57
     ]
    },
    {
     "name": "카라",
     "cat": "idol",
     "last": "2022-11",
     "v": [
      34,
      37,
      60
     ]
    },
    {
     "name": "펜타곤",
     "cat": "idol",
     "last": "2022-01",
     "v": [
      86,
      53,
      56
     ]
    }
   ]
  },
  "cycle": {
   "focus": "검정치마",
   "collected": "2026-12-01",
   "source": "영어 위키백과의 각 팀 음반 목록 문서",
   "note": "한국에서 낸 정규 음반과 EP(미니)만 셌다. 일본 발매, 리패키지, 라이브, 베스트, 싱글은 뺐다. 평균은 첫 음반부터 마지막 음반까지 음반 사이 간격의 평균이고, 점선은 마지막 음반부터 지금까지다.",
   "teams": [
    {
     "name": "검정치마",
     "cat": "indie",
     "releases": [
      {
       "date": "2008-11",
       "kind": "S",
       "label": "201"
      },
      {
       "date": "2011-07",
       "kind": "S",
       "label": "Don't You Worry Baby (I'm Only Swimming)"
      },
      {
       "date": "2017-05",
       "kind": "S",
       "label": "TEAM BABY"
      },
      {
       "date": "2019-02",
       "kind": "S",
       "label": "THIRSTY"
      },
      {
       "date": "2021-04",
       "kind": "E",
       "label": "Good Luck To You, Girl Scout!"
      },
      {
       "date": "2022-09",
       "kind": "S",
       "label": "TEEN TROUBLES"
      }
     ]
    },
    {
     "name": "잔나비",
     "cat": "indie",
     "releases": [
      {
       "date": "2014-12",
       "kind": "E",
       "label": "See Your Eyes"
      },
      {
       "date": "2016-08",
       "kind": "S",
       "label": "Monkey Hotel"
      },
      {
       "date": "2019-03",
       "kind": "S",
       "label": "전설"
      },
      {
       "date": "2020-11",
       "kind": "E",
       "label": "잔나비 소곡집 I"
      },
      {
       "date": "2021-07",
       "kind": "S",
       "label": "환상의 나라"
      },
      {
       "date": "2022-05",
       "kind": "E",
       "label": "잔나비 소곡집 II"
      },
      {
       "date": "2025-04",
       "kind": "S",
       "label": "Sound of Music Pt. 1"
      },
      {
       "date": "2025-10",
       "kind": "S",
       "label": "Sound of Music Pt. 2: Life"
      }
     ]
    },
    {
     "name": "혁오",
     "cat": "indie",
     "releases": [
      {
       "date": "2014-09",
       "kind": "E",
       "label": "20"
      },
      {
       "date": "2015-05",
       "kind": "E",
       "label": "22"
      },
      {
       "date": "2017-04",
       "kind": "S",
       "label": "23"
      },
      {
       "date": "2018-05",
       "kind": "E",
       "label": "24"
      },
      {
       "date": "2020-01",
       "kind": "E",
       "label": "사랑으로"
      },
      {
       "date": "2024-07",
       "kind": "S",
       "label": "AAA (합작)"
      },
      {
       "date": "2026-11",
       "kind": "S",
       "label": "33"
      }
     ]
    },
    {
     "name": "새소년",
     "cat": "indie",
     "releases": [
      {
       "date": "2017-10",
       "kind": "E",
       "label": "여름깃"
      },
      {
       "date": "2020-02",
       "kind": "E",
       "label": "비적응"
      },
      {
       "date": "2025-08",
       "kind": "S",
       "label": "Now"
      }
     ]
    },
    {
     "name": "방탄소년단",
     "cat": "idol",
     "releases": [
      {
       "date": "2013-09",
       "kind": "E",
       "label": "O!RUL8,2?"
      },
      {
       "date": "2014-02",
       "kind": "E",
       "label": "Skool Luv Affair"
      },
      {
       "date": "2014-08",
       "kind": "S",
       "label": "Dark & Wild"
      },
      {
       "date": "2015-04",
       "kind": "E",
       "label": "화양연화 pt.1"
      },
      {
       "date": "2015-11",
       "kind": "E",
       "label": "화양연화 pt.2"
      },
      {
       "date": "2016-10",
       "kind": "S",
       "label": "Wings"
      },
      {
       "date": "2017-09",
       "kind": "E",
       "label": "Love Yourself 承 Her"
      },
      {
       "date": "2018-05",
       "kind": "S",
       "label": "Love Yourself 轉 Tear"
      },
      {
       "date": "2019-04",
       "kind": "E",
       "label": "Map of the Soul: Persona"
      },
      {
       "date": "2020-02",
       "kind": "S",
       "label": "Map of the Soul: 7"
      },
      {
       "date": "2020-11",
       "kind": "S",
       "label": "BE"
      },
      {
       "date": "2026-03",
       "kind": "S",
       "label": "Arirang"
      }
     ]
    },
    {
     "name": "BLACKPINK",
     "cat": "idol",
     "releases": [
      {
       "date": "2018-06",
       "kind": "E",
       "label": "Square Up"
      },
      {
       "date": "2019-04",
       "kind": "E",
       "label": "Kill This Love"
      },
      {
       "date": "2020-10",
       "kind": "S",
       "label": "The Album"
      },
      {
       "date": "2022-09",
       "kind": "S",
       "label": "Born Pink"
      },
      {
       "date": "2026-02",
       "kind": "E",
       "label": "Deadline"
      }
     ]
    },
    {
     "name": "소녀시대",
     "cat": "idol",
     "releases": [
      {
       "date": "2007-11",
       "kind": "S",
       "label": "소녀시대"
      },
      {
       "date": "2009-01",
       "kind": "E",
       "label": "Gee"
      },
      {
       "date": "2009-06",
       "kind": "E",
       "label": "소원을 말해봐"
      },
      {
       "date": "2010-01",
       "kind": "S",
       "label": "Oh!"
      },
      {
       "date": "2010-10",
       "kind": "E",
       "label": "훗"
      },
      {
       "date": "2011-10",
       "kind": "S",
       "label": "The Boys"
      },
      {
       "date": "2013-01",
       "kind": "S",
       "label": "I Got a Boy"
      },
      {
       "date": "2014-02",
       "kind": "E",
       "label": "Mr.Mr."
      },
      {
       "date": "2015-08",
       "kind": "S",
       "label": "Lion Heart"
      },
      {
       "date": "2017-08",
       "kind": "S",
       "label": "Holiday Night"
      },
      {
       "date": "2022-08",
       "kind": "S",
       "label": "Forever 1"
      }
     ]
    },
    {
     "name": "GOT7",
     "cat": "idol",
     "releases": [
      {
       "date": "2014-01",
       "kind": "E",
       "label": "Got It?"
      },
      {
       "date": "2014-06",
       "kind": "E",
       "label": "Got Love"
      },
      {
       "date": "2014-11",
       "kind": "S",
       "label": "Identify"
      },
      {
       "date": "2015-07",
       "kind": "E",
       "label": "Just Right"
      },
      {
       "date": "2015-09",
       "kind": "E",
       "label": "Mad"
      },
      {
       "date": "2016-03",
       "kind": "E",
       "label": "Flight Log: Departure"
      },
      {
       "date": "2016-09",
       "kind": "S",
       "label": "Flight Log: Turbulence"
      },
      {
       "date": "2017-03",
       "kind": "E",
       "label": "Flight Log: Arrival"
      },
      {
       "date": "2017-10",
       "kind": "E",
       "label": "7 for 7"
      },
      {
       "date": "2018-03",
       "kind": "E",
       "label": "Eyes on You"
      },
      {
       "date": "2018-09",
       "kind": "S",
       "label": "Present: You"
      },
      {
       "date": "2019-05",
       "kind": "E",
       "label": "Spinning Top"
      },
      {
       "date": "2019-11",
       "kind": "E",
       "label": "Call My Name"
      },
      {
       "date": "2020-04",
       "kind": "E",
       "label": "Dye"
      },
      {
       "date": "2020-11",
       "kind": "S",
       "label": "Breath of Love: Last Piece"
      },
      {
       "date": "2022-05",
       "kind": "E",
       "label": "GOT7"
      },
      {
       "date": "2025-01",
       "kind": "E",
       "label": "Winter Heptagon"
      }
     ]
    },
    {
     "name": "위너",
     "cat": "idol",
     "releases": [
      {
       "date": "2014-08",
       "kind": "S",
       "label": "2014 S/S"
      },
      {
       "date": "2016-02",
       "kind": "E",
       "label": "EXIT : E"
      },
      {
       "date": "2018-04",
       "kind": "S",
       "label": "EVERYD4Y"
      },
      {
       "date": "2019-05",
       "kind": "E",
       "label": "WE"
      },
      {
       "date": "2019-10",
       "kind": "E",
       "label": "CROSS"
      },
      {
       "date": "2020-04",
       "kind": "S",
       "label": "Remember"
      },
      {
       "date": "2022-07",
       "kind": "E",
       "label": "Holiday"
      }
     ]
    },
    {
     "name": "마마무",
     "cat": "idol",
     "releases": [
      {
       "date": "2014-06",
       "kind": "E",
       "label": "Hello"
      },
      {
       "date": "2014-11",
       "kind": "E",
       "label": "Piano Man"
      },
      {
       "date": "2015-06",
       "kind": "E",
       "label": "Pink Funky"
      },
      {
       "date": "2016-02",
       "kind": "S",
       "label": "Melting"
      },
      {
       "date": "2016-11",
       "kind": "E",
       "label": "Memory"
      },
      {
       "date": "2017-06",
       "kind": "E",
       "label": "Purple"
      },
      {
       "date": "2018-03",
       "kind": "E",
       "label": "Yellow Flower"
      },
      {
       "date": "2018-07",
       "kind": "E",
       "label": "Red Moon"
      },
      {
       "date": "2018-11",
       "kind": "E",
       "label": "Blue;s"
      },
      {
       "date": "2019-03",
       "kind": "E",
       "label": "White Wind"
      },
      {
       "date": "2019-11",
       "kind": "S",
       "label": "Reality in Black"
      },
      {
       "date": "2020-11",
       "kind": "E",
       "label": "Travel"
      },
      {
       "date": "2021-06",
       "kind": "E",
       "label": "WAW"
      },
      {
       "date": "2022-10",
       "kind": "E",
       "label": "Mic On"
      }
     ]
    },
    {
     "name": "카라",
     "cat": "idol",
     "releases": [
      {
       "date": "2007-03",
       "kind": "S",
       "label": "The First Blooming"
      },
      {
       "date": "2008-07",
       "kind": "E",
       "label": "Rock U"
      },
      {
       "date": "2008-12",
       "kind": "E",
       "label": "Pretty Girl"
      },
      {
       "date": "2009-07",
       "kind": "S",
       "label": "Revolution"
      },
      {
       "date": "2010-02",
       "kind": "E",
       "label": "Lupin"
      },
      {
       "date": "2010-11",
       "kind": "E",
       "label": "Jumping"
      },
      {
       "date": "2011-09",
       "kind": "S",
       "label": "Step"
      },
      {
       "date": "2012-08",
       "kind": "E",
       "label": "Pandora"
      },
      {
       "date": "2013-09",
       "kind": "S",
       "label": "Full Bloom"
      },
      {
       "date": "2014-08",
       "kind": "E",
       "label": "Day & Night"
      },
      {
       "date": "2015-05",
       "kind": "E",
       "label": "In Love"
      },
      {
       "date": "2022-11",
       "kind": "E",
       "label": "Move Again"
      }
     ]
    },
    {
     "name": "펜타곤",
     "cat": "idol",
     "releases": [
      {
       "date": "2016-10",
       "kind": "E",
       "label": "Pentagon"
      },
      {
       "date": "2016-12",
       "kind": "E",
       "label": "Five Senses"
      },
      {
       "date": "2017-06",
       "kind": "E",
       "label": "Ceremony"
      },
      {
       "date": "2017-09",
       "kind": "E",
       "label": "Demo_01"
      },
      {
       "date": "2017-11",
       "kind": "E",
       "label": "Demo_02"
      },
      {
       "date": "2018-04",
       "kind": "E",
       "label": "Positive"
      },
      {
       "date": "2018-09",
       "kind": "E",
       "label": "Thumbs Up!"
      },
      {
       "date": "2019-03",
       "kind": "E",
       "label": "Genie:us"
      },
      {
       "date": "2019-07",
       "kind": "E",
       "label": "Sum(me:r)"
      },
      {
       "date": "2020-02",
       "kind": "S",
       "label": "Universe: The Black Hall"
      },
      {
       "date": "2020-10",
       "kind": "E",
       "label": "We:th"
      },
      {
       "date": "2021-03",
       "kind": "E",
       "label": "Love or Take"
      },
      {
       "date": "2022-01",
       "kind": "E",
       "label": "In:vite U"
      }
     ]
    }
   ]
  },
  "albums": {
   "note": "가사 문장에 태그를 붙여 센 값이다. 사랑 비중은 사랑을 다룬 문장의 비율, 태도는 1(체념)부터 5(확신)까지의 평균, 밝음과 어두움은 3부작 세 장의 사랑 가사만 따로 본 비율이다. 가는 눈금은 다른 앨범의 값이다.",
   "albums": [
    {
     "key": "A",
     "title": "201",
     "date": "2008.11",
     "distance": "가사를 의식 안 함",
     "love": 69,
     "attitude": 2.49
    },
    {
     "key": "B",
     "title": "Don't You Worry Baby (I'm Only Swimming)",
     "date": "2011.7.13",
     "distance": "직접 연결",
     "love": 59,
     "attitude": 2.51
    },
    {
     "key": "C",
     "title": "TEAM BABY",
     "date": "2017.5.30",
     "distance": "연결을 부정",
     "love": 80,
     "attitude": 3.86,
     "bright": 82,
     "dark": 13
    },
    {
     "key": "D",
     "title": "THIRSTY",
     "date": "2019.2.12",
     "distance": "허구라고 선언",
     "love": 93,
     "attitude": 1.94,
     "bright": 5,
     "dark": 84
    },
    {
     "key": "E",
     "title": "Good Luck To You, Girl Scout!",
     "date": "2021.4.30",
     "distance": "남의 이야기",
     "ep": true
    },
    {
     "key": "F",
     "title": "TEEN TROUBLES",
     "date": "2022.9.15",
     "distance": "자전적이라고 선언",
     "love": 58,
     "attitude": 2.9,
     "bright": 38,
     "dark": 38
    }
   ]
  }
 },
 "theme": {
  "title": {
   "variant": "A",
   "A": {
    "accent": "#f5a524",
    "contrast": 1.5,
    "warm": 0.22,
    "grain": 0.35,
    "bloom": 0.45,
    "posX": 58,
    "posY": 30,
    "zoom": 1,
    "fade": 70
   },
   "B": {
    "accent": "#4ea7f0",
    "contrast": 1.2,
    "warm": 0,
    "grain": 0.18,
    "bloom": 0.4,
    "posX": 58,
    "posY": 30,
    "zoom": 1,
    "fade": 70
   }
  },
  "albumColors": {},
  "bgMix": 5,
  "desat": 0.8,
  "blend": 0.5
 }
};
