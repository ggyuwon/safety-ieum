/* 안전이음 — 서울 안전체험기관 데이터 (기관 추가·수정은 이 파일에서 합니다)
   우선 출처: 서울특별시교육청「서울 영유아 체험 지도」(2026. 11. 발행) CATEGORY 05 안전.
   광나루안전체험관은 위 책자에 없어 서울시·한국관광공사 공식 자료로 별도 확인했습니다.
   확인되지 않은 항목은 '공식 홈페이지 확인 필요'로 둡니다. 좌표(위도, 경도)는 항목마다 출처를 적었습니다.
   ageMin/ageMax: 자료에 적힌 나이 숫자 그대로(만 나이·연 나이 표기가 기관마다 다름). null = 제한 없음 또는 미확인. */
(function () {
  const CHECKED = '2026-12-13';
  const PDF = { t: '서울특별시교육청「서울 영유아 체험 지도」(2026. 11.) 안전 영역', u: 'https://www.sen.go.kr' };
  const ASK = '공식 홈페이지 확인 필요';
  const I = [
    {
      id: 'guro', name: '구로재난안전체험장', gu: '구로구', icon: 'guro',
      addr: '서울특별시 구로구 경인로 416 (구로창의문화예술센터 1층)',
      lat: 37.4982916, lng: 126.8658154, coordSrc: '경인로 416(구로창의문화예술센터) 건물 좌표 — 공연장 정보(oazis.app)',
      intro: '화재·지진·태풍 같은 재난 상황을 직접 체험하며 초기 대응 방법을 익히는 구립 체험장입니다. 심폐소생술, 화재진압·대피, 지진·풍수해 체험을 운영하며 보호자와 가족도 함께 참여할 수 있습니다.',
      phone: '070-5056-5665(개인), 02-850-0927(단체)',
      hours: '월~토 10:00~16:30', closed: '일요일, 공휴일, 임시공휴일', fee: '무료',
      howTo: '구로구청 홈페이지·서울시 공공서비스예약, 15~30명 단체는 전화 문의',
      ageText: '만 5세~초등학생 (보호자·가족 동반 참여 가능)', ageMin: 5, ageMax: null,
      duration: '회차당 90분 (운영 시간표 기준)', capacity: '단체 15~30명 (전화 문의)',
      group: { ok: true, text: '가능 — 15~30명 단체, 만 5세 이상 (전화 예약 02-850-0927)' },
      programs: [
        { name: '재난안전체험교육', content: '심폐소생술(CPR), 화재진압체험, 화재대피체험, 엘리베이터사고체험, 지진안전체험, 풍수해체험', age: '만 5세~초등학생', time: '90분', people: '15~30명 단체', schedule: '월~금 10:00~11:30 / 13:00~14:30 / 15:00~16:30, 토 10:00~11:30', fee: '무료' }
      ],
      areas: ['disaster', 'aid'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '전용 주차장이 없어 대중교통 이용을 권장합니다(서울시 공공서비스예약 안내). 1호선 구일역 2번 출구에서 약 410m.',
      links: { home: 'https://www.gurosisul.or.kr/mod.asp?m=business&s=d03', reserve: 'https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S241004140158350567', reserveNote: '서울시 공공서비스예약의 개별 접수 항목이라 회차가 바뀔 수 있어요.' },
      sources: [PDF, { t: '서울특별시 공공서비스예약 — 구로 재난안전체험장', u: 'https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S241004140158350567' }]
    },
    {
      id: 'poli', name: '로보카폴리어린이교통공원', gu: '노원구', icon: 'poli',
      addr: '서울특별시 노원구 덕릉로 483',
      lat: 37.645622, lng: 127.062584, coordSrc: '덕릉로 483 — 트립어드바이저 장소 정보',
      intro: '신호등·횡단보도 등 일상 속 교통시설 이용법을 어린이 눈높이로 배우는 체험형 교통안전 공원입니다. 애니메이션을 활용한 교육으로 교통사고 예방 수칙을 익힙니다.',
      phone: '02-973-3925',
      hours: '월~금 1회 10:00, 2회 11:00', closed: '토요일, 일요일, 공휴일', fee: '무료',
      howTo: '홈페이지 예약 (안전생활실천시민연합)',
      ageText: '5세 이상~초등학생', ageMin: 5, ageMax: null,
      duration: ASK, capacity: ASK,
      group: { ok: null, text: ASK },
      programs: [
        { name: '교통안전놀이터', content: '로보카폴리 교통안전이야기 애니메이션을 통한 체험', age: '5세 이상~초등학생', time: ASK, people: ASK, schedule: '월~금 10:00, 11:00', fee: '무료' }
      ],
      areas: ['traffic'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '7호선 중계역 6번 출구 앞.',
      links: { home: 'http://www.safelife.or.kr/edu/edu_1_1_1.php', reserve: 'http://www.safelife.or.kr/edu/edu_1_1_1.php' },
      sources: [PDF, { t: '안전생활실천시민연합 — 어린이교통공원 예약하기', u: 'http://www.safelife.or.kr/edu/edu_1_1_1.php' }]
    },
    {
      id: 'boramae', name: '보라매안전체험관', gu: '동작구', icon: 'boramae',
      addr: '서울특별시 동작구 여의대방로20나길 16 (보라매공원 내)',
      lat: 37.4927712, lng: 126.9170249, coordSrc: '여의대방로20나길 16 — 당근 장소 정보·HEARTISENSE 위치(두 자료 일치)',
      intro: '서울시 소방재난본부가 운영하는 안전교육 기관으로, 화재·지진 등 재난 상황을 실제와 비슷하게 체험하며 위기 대응 요령을 익힙니다. 1층 소방역사박물관은 자유관람할 수 있습니다.',
      phone: '02-2027-4100',
      hours: '화~일(공휴일 포함) 10:00~17:00', closed: '매주 월요일, 1월 1일, 설·추석 당일', fee: '무료',
      howTo: '홈페이지 예약, 소방역사박물관은 현장 방문 자유관람',
      ageText: '6~7세 미취학 아동 (보호자 동반 필수)', ageMin: 6, ageMax: 7,
      duration: '60분', capacity: ASK,
      group: { ok: true, text: '가능 — 어린이안전체험(단체), 6~7세 미취학 아동 (보호자 동반 기준은 공식 홈페이지 확인 필요)' },
      programs: [
        { name: '어린이안전체험(단체)', content: '어린이 안전 체험', age: '6~7세 미취학 아동 (보호자 동반 필수)', time: '60분', people: ASK, schedule: '화~금 10:30~11:30', fee: '무료' }
      ],
      areas: ['disaster'], nuri: ['신체운동·건강 — 안전하게 생활하기', '자연탐구'],
      tips: '신림선 보라매공원역에서 도보로 이동(보라매공원 안).',
      links: { home: 'https://fire.seoul.go.kr/boramea/main/main.do', reserve: 'https://fire.seoul.go.kr/boramea/main/main.do', reserveNote: '홈페이지의 체험 예약 메뉴를 이용해요.' },
      sources: [PDF, { t: '보라매안전체험관 누리집', u: 'https://fire.seoul.go.kr/boramea/main/main.do' }]
    },
    {
      id: 'koroad', name: '한국도로교통공단 교통안전교육센터', gu: '서초구', icon: 'koroad',
      addr: '서울특별시 서초구 양재대로 242 (한국도로교통공단 서울특별시지부)',
      lat: 37.4661078, lng: 127.0441254, coordSrc: '양재대로 242(염곡동 300-11) — 도로명주소 좌표(주소가)',
      intro: '교통질서와 교통사고 예방을 위해 대상별 교통안전교육을 제공하는 공단 교육센터입니다. 어린이 교통안전 체험관에서 실제 자동차의 사각지대, 옷 색깔에 따라 운전자에게 보이는 정도 등을 체험합니다.',
      phone: '02-3498-2071',
      hours: '월~금 10:30~11:30', closed: '토·일요일, 법정공휴일', fee: '무료',
      howTo: '홈페이지 예약 (최소 10명 이상)',
      ageText: '3~5세 (공단 누리집 안내: 5·6·7세 = 만 3·4·5세)', ageMin: 3, ageMax: 7,
      duration: '60분', capacity: '30명 단위 (최소 10명, 공단 안내 최대 60명)',
      group: { ok: true, text: '가능 — 30명 단위(최소 10명)' },
      programs: [
        { name: '교통안전 체험관', content: '실제 자동차를 관찰하는 사각지대 체험, 비 오거나 어두운 날 옷 색깔에 따라 운전자에게 어떻게 보이는지 비교하는 크로마키 체험 등', age: '3~5세', time: '60분', people: '30명 단위(최소 10명)', schedule: '월~금 10:30~11:30 (공단 이러닝센터 안내에는 2회차 13:30~14:30도 있어요 — 기관 확인)', fee: '무료' }
      ],
      areas: ['traffic'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '주변 도로 불법주정차는 견인 대상이에요. 양재시민의숲 유료주차장 이용(교육장까지 도보 약 15분, 공단 안내).',
      links: { home: 'https://trafficedu.koroad.or.kr', reserve: 'https://trafficedu.koroad.or.kr', reserveNote: '교육센터 누리집의 ‘어린이 교통안전 체험관 예약’ 메뉴를 이용해요.' },
      sources: [PDF, { t: '한국도로교통공단 교통안전 교육센터 — 교육센터 소개', u: 'https://trafficedu.koroad.or.kr/home/intro/centerIntro' }]
    },
    {
      id: 'metro', name: '서울교통공사 시민안전체험·홍보관', gu: '서초구', icon: 'metro',
      addr: '서울특별시 서초구 신반포로 241, 7호선 반포역 지하 1층',
      lat: 37.50806, lng: 127.01167, coordSrc: '7호선 반포역 좌표 — 위키백과(체험관이 역사 지하 1층에 있음)',
      intro: '7호선 반포역 안에 있는 ‘안전테마 문화공간’으로, VR과 게임 형식의 체험으로 지하철 화재 등 재난 상황 대처 능력을 기릅니다.',
      phone: '02-6311-7058',
      hours: '화~토 09:00~18:00', closed: '월요일, 일요일, 1월 1일, 설·추석 당일 및 전후일, 근로자의 날, 공휴일 다음 날(공휴일이 금요일이면 다음 주 첫 평일)', fee: '무료',
      howTo: '홈페이지 예약 (회차당 12인 이내)',
      ageText: '전 연령', ageMin: null, ageMax: null,
      duration: '대면 회차 90분 (운영 시간표 기준)', capacity: '회차당 12인 이내',
      group: { ok: 'limited', text: '소규모만 가능 — 회차당 12인 이내 (유아에게 알맞은 체험은 공식 홈페이지 확인 필요)' },
      programs: [
        { name: '대면·비대면 안전체험', content: 'VR 안전체험, 심폐소생술 실습, 화재 대피 마스크 사용법, 전동차 모의운전 연습, 안전홍보관 관람', age: '전 연령', time: '대면 90분', people: '회차당 12인 이내', schedule: '화~토 (1회) 09:00~10:00 금·토, (2회) 10:00~11:30, (3회) 13:00~14:30, (4회) 14:30~16:00, (5회) 16:00~17:30', fee: '무료' }
      ],
      areas: ['disaster', 'aid'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '지하철로 바로 갈 수 있어요(7호선 반포역).',
      links: { home: 'https://www.seoulmetro.co.kr/kr/safetyExperience.do?menuIdx=753&reservegroupid=6', reserve: 'https://www.seoulmetro.co.kr/kr/safetyExperience.do?menuIdx=753&reservegroupid=6' },
      sources: [PDF]
    },
    {
      id: 'seongdong', name: '성동생명안전배움터', gu: '성동구', icon: 'seongdong',
      addr: '서울특별시 성동구 마조로11길 6 (마장국민체육센터 내)',
      lat: 37.5621302, lng: 127.0407900, coordSrc: '마조로11길 6 마장국민체육센터 — 성동구도시관리공단 누리집 위치 정보',
      intro: '2015년 서울시 최초의 지역형 종합 안전 체험장으로 문을 열었습니다. 심폐소생술, 화재·지진·선박 등 생애주기별 맞춤형 안전 체험 교육을 운영합니다.',
      phone: '02-2286-6087',
      hours: '월~금 09:00~18:00', closed: '주말, 공휴일 (성동구청 안내)', fee: '무료',
      howTo: '홈페이지 예약 (성동구민 대상 — 구청 안내, 기관 확인)',
      ageText: '만 6세 이상', ageMin: 6, ageMax: null,
      duration: '90분', capacity: '최대 25명 내외',
      group: { ok: true, text: '가능 — 최대 25명 내외, 만 6세 이상 (성동구민 대상 여부 기관 확인)' },
      programs: [
        { name: '재난안전체험', content: '재난(화재, 지진, 선박) 안전 체험', age: '만 6세 이상', time: '90분', people: '최대 25명 내외', schedule: '월·수·금 10:00~11:30 / 14:00~15:30', fee: '무료' }
      ],
      areas: ['disaster'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '왕십리역에서 도보 약 3~5분.',
      links: { home: 'https://www.sdsafe.co.kr/sd', reserve: 'https://www.sdsafe.co.kr/sd' },
      sources: [PDF, { t: '성동구청 — 안전한 성동 만들기 프로젝트(성동생명안전배움터 운영)', u: 'https://www.sd.go.kr/main/contents.do?key=3608' }]
    },
    {
      id: 'songpa', name: '송파안전체험교육관', gu: '송파구', icon: 'songpa',
      addr: '서울특별시 송파구 성내천로35길 53 (천마근린공원)',
      lat: 37.5005728, lng: 127.1591836, coordSrc: '성내천로35길 53 — 당근 장소 정보(서울 경계 바로 옆 천마근린공원)',
      intro: '어린이부터 성인까지 보고 듣고 체험하며 안전을 배우는 종합안전체험교육장입니다. 생활안전·교통안전·재난안전 등 여러 분야의 체험교육을 운영합니다.',
      phone: '02-406-5868',
      hours: '월~금 10:00 / 10:30 / 13:00 / 15:00, 토 10:30 / 13:00 / 14:00', closed: '일요일, 공휴일', fee: '무료',
      howTo: '홈페이지 예약',
      ageText: '프로그램별 상이 (안전동화구연 4~5세 권장, 생활안전 5세 이상 권장)', ageMin: 4, ageMax: null,
      duration: '프로그램별 상이', capacity: '프로그램별 상이',
      group: { ok: true, text: '가능 — 평일 단체 회차 운영 (프로그램별 인원 확인)' },
      programs: [
        { name: '안전동화구연교육', content: '자원활동가 강사가 4~5세 유아 눈높이에 맞춰 진행하는 안전동화구연', age: '4~5세 유아(권장)', time: '40분', people: '최대 20명', schedule: '평일 10:00, 11:00', fee: '무료', src: '송파안전체험교육관 누리집' },
        { name: '생활안전교육', content: '집에서 일어날 수 있는 안전사고와 대처 방법 배우기', age: '5세 이상~초등 저학년(권장)', time: ASK, people: ASK, schedule: '월~금 10:30, 13:00, 15:00', fee: '무료' },
        { name: '교통안전 (철도·선박·항공)', content: '철도·선박·항공 안전수칙과 비상탈출 체험', age: ASK, time: '90분', people: '최대 60명', schedule: '10:30, 13:00, 15:00 (토·일 휴무)', fee: '무료', src: '국민안전교육플랫폼' },
        { name: '재난안전교육', content: '화재·태풍·지진의 대처 방법을 배우고 소화기·시뮬레이터로 체험', age: '6세 이상~성인(권장)', time: '90분', people: '최대 20명', schedule: '평일 10:30, 13:00, 15:00', fee: '무료', src: '송파안전체험교육관 누리집' }
      ],
      areas: ['life', 'traffic', 'disaster'], nuri: ['신체운동·건강 — 안전하게 생활하기', '의사소통'],
      tips: '5호선 마천역 2번 출구에서 도보 약 15분, 주차장 있음.',
      links: { home: 'https://www.isafeschool.com', reserve: 'https://www.isafeschool.com' },
      sources: [PDF, { t: '송파안전체험교육관 — 안전동화구연교육', u: 'https://www.isafeschool.com/information-use/program/safety-fairytale/' }, { t: '송파안전체험교육관 — 재난안전교육', u: 'https://www.isafeschool.com/information-use/program/disaster-safety/' }, { t: '행정안전부 국민안전교육플랫폼 — 송파안전체험교육관', u: 'https://kasem.safekorea.go.kr/ptlCont.do?url=sftCnterDtl&pgParam=T000000003%2F%2F%2F%2F%2F%2Fall%2F%2F1%2Fdetail' }]
    },
    {
      id: 'mokdong', name: '목동재난체험관', gu: '양천구', icon: 'mokdong',
      addr: '서울특별시 양천구 안양천로 909 (목동 공영주차장 내)',
      lat: 37.525917, lng: 126.8765002, coordSrc: '안양천로 909 목동 공영주차장 — 충전소 위치 정보(같은 주소)',
      intro: '서울시가 세운 에듀테인먼트 종합 재난체험관입니다. 재난 상황 대피·도움 요청 방법을 익히는 안전행동학습관과, 홍수·태풍·지진을 게임처럼 체험하는 재난방 탈출체험을 운영합니다.',
      phone: '02-2655-2088',
      hours: '월~금 10:00~17:00(6회), 홀수 달 토요일 1일 운영(몇째 주인지는 공식 홈페이지 확인 필요)', closed: '토·일요일, 공휴일 (홀수 달 운영 토요일 제외)', fee: '무료',
      howTo: '홈페이지 예약',
      ageText: '만 4세 이상(개인), 만 3세 이상(단체)', ageMin: 3, ageMax: null,
      duration: '미취학 아동 60분 (체험관 예약 안내)', capacity: ASK,
      group: { ok: true, text: '가능 — 미취학 아동 단체 회차 운영, 만 3세 이상' },
      programs: [
        { name: '재난체험 프로그램', content: '재난상황 대피·도움 요청하기·대처 방법을 익히는 안전행동학습관, 홍수·태풍·지진을 게임 기반으로 체험하는 재난방 탈출체험', age: '만 4세 이상(개인), 만 3세 이상(단체)', time: '미취학 60분 / 초등 이상 90분', people: ASK, schedule: '월~금 (1회) 10:00 단체, (2회) 10:30 단체, (3회) 11:00 단체, (4회) 13:30 개인, (5회) 14:00 단체, (6회) 15:30 개인', fee: '무료' }
      ],
      areas: ['disaster'], nuri: ['신체운동·건강 — 안전하게 생활하기', '사회관계'],
      tips: '5호선 오목교역 3번 출구에서 도보 약 5분. 단체 버스는 공영주차장 무료(서울시 안내). VR 체험은 초등학생 이상.',
      links: { home: 'https://www.mokdongdstc.com', reserve: 'https://www.mokdongdstc.com/reservation/' },
      sources: [PDF, { t: '목동재난체험관 — 체험관 예약', u: 'https://www.mokdongdstc.com/reservation/' }]
    },
    {
      id: 'gwangnaru', name: '광나루안전체험관', gu: '광진구', icon: 'gwangnaru',
      addr: '서울특별시 광진구 능동로 238 (서울어린이대공원 정문 옆)',
      lat: 37.5495607, lng: 127.0810294, coordSrc: '한국관광공사 관광정보 좌표(국내 체험 정보 사이트 게시)',
      intro: '서울시 소방재난본부가 운영하는 국내 최초의 재난안전체험관입니다. 지진·풍수해·선박·화재대피·지하철 등 다양한 재난 상황을 소방공무원의 안내로 직접 체험합니다.',
      phone: '02-2049-4061',
      hours: '화~일 09:00~17:00', closed: '매주 월요일, 1월 1일, 설·추석 당일', fee: '무료',
      howTo: '누리집 사전 예약 필수(당일 인터넷 예약 불가), 어린이는 보호자 동반, 긴바지·양말 착용',
      ageText: '새싹 어린이안전체험 5~7세, 재난안전체험 6세 이상', ageMin: 5, ageMax: null,
      duration: '새싹 어린이 60분 / 재난안전 90분', capacity: ASK,
      group: { ok: null, text: ASK },
      programs: [
        { name: '새싹 어린이안전체험', content: '5~7세 미취학 유아를 위한 어린이 안전체험(인형극·지진체험 등)', age: '5~7세 미취학 유아', time: '60분', people: ASK, schedule: '평일 10:30, 하루 1회 (최신 일정은 공식 홈페이지 확인 필요)', fee: '무료' },
        { name: '재난안전체험', content: '지진·풍수해·선박·화재대피 등 재난 체험', age: '6세 이상', time: '90분', people: ASK, schedule: ASK, fee: '무료' }
      ],
      areas: ['disaster'], nuri: ['서울 영유아 체험 지도 미수록 — 신체운동·건강(안전하게 생활하기)과 연계해 활용할 수 있어요(안전이음 정리)'],
      tips: '7호선 어린이대공원역에서 가까워요. 반바지·치마·맨발은 체험 불가(관광공사 안내).',
      links: { home: 'https://fire.seoul.go.kr/gwangnaru/main/main.do', reserve: 'https://fire.seoul.go.kr/gwangnaru/main/main.do', reserveNote: '누리집의 체험 예약 메뉴를 이용해요.' },
      sources: [
        { t: '광나루 안전체험관 — 예약/체험수료증(휴관일 안내)', u: 'https://fire.seoul.go.kr/gwangnaru/pages/cnts.do?id=4064' },
        { t: '서울시「내 손안에 서울」— 광나루안전체험관 안전 실습(2026. 6. 1.)', u: 'https://mediahub.seoul.go.kr/archives/2018319' },
        { t: '한국관광공사 열린관광 — 광나루안전체험관', u: 'https://access.visitkorea.or.kr/ms/detail.do?cotId=093efb12-f984-4eb7-8c8b-7f91226b01d2' },
        { t: '서울특별시 여성·가족 안내 — 서울시민안전체험관', u: 'https://www.seoul.go.kr/story/womanguide/sub3_11.html' }
      ]
    }
  ];
  I.forEach(x => { x.checked = CHECKED; });
  const dirUrl = x => `https://map.kakao.com/link/to/${encodeURIComponent(x.name)},${x.lat},${x.lng}`;
  window.SafetyMapData = { institutions: I, CHECKED, ASK, dirUrl, pdf: PDF };
})();
