/* 안전이음 · 연간 안전교육 계획 엔진
   - 브라우저(window.PlanEngine)와 Node(module.exports) 모두에서 동작
   - 날짜는 모두 'YYYY-MM-DD' 문자열, 계산은 UTC 기준(시간대 영향 없음) */
(function (root) {
'use strict';

/* ---------- 1. 기준 (교육부고시 제2023-33호 [별표 1] 유치원) ---------- */
const STANDARD = {
  law: '학교안전교육 실시 기준 등에 관한 고시',
  no: '교육부고시 제2023-33호',
  date: '2023. 10. 16. 일부개정·시행',
  total: 51,
  drillTypesMin: 2 // 비고 5: 재난 유형별 대비 훈련 매 학년도 2종류 이상(재난안전교육에 포함)
};
/* 편성 단위(약물·사이버는 시간을 따로 편성) */
const PLAN_AREAS = [
  { key: 'life',     name: '생활안전',               units: 13, group: 'life' },
  { key: 'traffic',  name: '교통안전',               units: 10, group: 'traffic' },
  { key: 'violence', name: '폭력예방 및 신변보호',   units: 8,  group: 'violence' },
  { key: 'drug',     name: '약물 중독 예방',         units: 5,  group: 'addiction' },
  { key: 'cyber',    name: '사이버 중독 예방',       units: 5,  group: 'addiction' },
  { key: 'disaster', name: '재난안전',               units: 6,  group: 'disaster' },
  { key: 'job',      name: '직업안전',               units: 2,  group: 'job' },
  { key: 'aid',      name: '응급처치',               units: 2,  group: 'aid' }
];
/* 학기당 최소 실시 횟수는 7개 영역 단위로 적용 */
const GROUPS = [
  { key: 'life',      name: '생활안전',                 units: 13, sem: 2 },
  { key: 'traffic',   name: '교통안전',                 units: 10, sem: 3 },
  { key: 'violence',  name: '폭력예방 및 신변보호',     units: 8,  sem: 2 },
  { key: 'addiction', name: '약물 및 사이버 중독 예방', units: 10, sem: 2 },
  { key: 'disaster',  name: '재난안전',                 units: 6,  sem: 2 },
  { key: 'job',       name: '직업안전',                 units: 2,  sem: 1 },
  { key: 'aid',       name: '응급처치',                 units: 2,  sem: 1 }
];
const AREA = Object.fromEntries(PLAN_AREAS.map(a => [a.key, a]));

/* ---------- 2. 공휴일 (관공서 공휴일·대체공휴일) ----------
   2026: 공개 공휴일 목록 대조(노동절·제헌절·지방선거일 포함)
   2027: 우주항공청 「2027년 월력요항」·한국천문연구원 특일 정보
   2028(1~2월): 월력요항 공고 전 — 음력 환산 예상값 */
const HOLIDAYS = {
  '2026-01-01':'1월 1일','2026-02-16':'설날 연휴','2026-02-17':'설날','2026-02-18':'설날 연휴',
  '2026-03-01':'3·1절','2026-03-02':'대체공휴일(3·1절)','2026-05-01':'노동절','2026-05-05':'어린이날',
  '2026-05-24':'부처님오신날','2026-05-25':'대체공휴일(부처님오신날)','2026-06-03':'전국동시지방선거일',
  '2026-06-06':'현충일','2026-07-17':'제헌절','2026-08-15':'광복절','2026-08-17':'대체공휴일(광복절)',
  '2026-09-24':'추석 연휴','2026-09-25':'추석','2026-09-26':'추석 연휴','2026-10-03':'개천절',
  '2026-10-05':'대체공휴일(개천절)','2026-10-09':'한글날','2026-12-25':'기독탄신일',
  '2027-01-01':'1월 1일','2027-02-06':'설날 연휴','2027-02-07':'설날','2027-02-08':'설날 연휴',
  '2027-02-09':'대체공휴일(설날)','2027-03-01':'3·1절','2027-05-01':'노동절','2027-05-03':'대체공휴일(노동절)',
  '2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일','2027-07-17':'제헌절',
  '2027-07-19':'대체공휴일(제헌절)','2027-08-15':'광복절','2027-08-16':'대체공휴일(광복절)',
  '2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절',
  '2027-10-04':'대체공휴일(개천절)','2027-10-09':'한글날','2027-10-11':'대체공휴일(한글날)',
  '2027-12-25':'기독탄신일','2027-12-27':'대체공휴일(기독탄신일)',
  '2028-01-01':'1월 1일','2028-01-26':'설날 연휴','2028-01-27':'설날','2028-01-28':'설날 연휴'
};
const HOLIDAY_RANGE = { from: '2026-01-01', to: '2028-02-29' };
const HOLIDAY_PROVISIONAL_FROM = '2028-01-01';

/* ---------- 3. 교육활동 데이터 ----------
   mid: 표준안 내용 체계의 중분류, midOk: 공개 자료로 명칭을 확인했는지
   name(교육활동명)·goal·content·when 은 모두 자체 기획(공식 자료집 세부 내용 미확인)
   when: 권장 월(숫자) 또는 'start' | 'beforeSummer' | 'beforeWinter' | 'end' */
const A = (id, area, mid, midOk, topic, name, goal, content, when, drill) =>
  ({ id, area, mid, midOk, topic, name, goal, content, when, units: 1,
     materialId: null, gameId: null, origin: 'self', drill: drill || null });
const ACTIVITIES = [
  A('LIFE-01','life','시설 및 제품이용 안전',true,'유치원 시설 안전','우리 유치원 안전 탐험','유치원 안의 위험한 곳과 안전한 곳을 안다.','교실·복도·계단·화장실의 안전 약속 정하기','start'),
  A('LIFE-02','life','시설 및 제품이용 안전',true,'놀잇감과 도구 안전','놀잇감과 도구를 안전하게 써요','놀잇감·가위 등 도구의 바른 사용법을 익힌다.','도구 사용 약속, 정리정돈',3),
  A('LIFE-03','life','신체활동 안전',true,'실외 놀이 안전','바깥 놀이터 놀이 약속','놀이기구를 차례대로 안전하게 이용한다.','미끄럼틀·그네 이용 순서와 거리 지키기',4),
  A('LIFE-04','life','유괴 및 미아사고 방지',true,'미아 예방','길을 잃었을 때 이렇게 해요','길을 잃었을 때 도움을 요청하는 방법을 안다.','제자리에서 기다리기, 도움 요청할 어른 찾기',4),
  A('LIFE-05','life','신체활동 안전',true,'현장체험학습 안전','현장체험학습 안전 약속','바깥 나들이에서 지켜야 할 약속을 안다.','줄 서서 이동하기, 선생님과 함께 다니기',5),
  A('LIFE-06','life','시설 및 제품이용 안전',true,'가정 속 위험','집 안의 위험한 물건 알기','가정에서 위험할 수 있는 물건을 구별한다.','콘센트·칼·뜨거운 물 등 위험 물건 찾기',5),
  A('LIFE-07','life','신체활동 안전',true,'물놀이 안전','물놀이 안전 수칙','물놀이 전후에 지켜야 할 약속을 안다.','준비운동, 구명조끼, 어른과 함께 물에 들어가기',6),
  A('LIFE-08','life','유괴 및 미아사고 방지',true,'방학 중 안전','여름방학 안전 약속','방학 동안 스스로 지킬 안전 약속을 정한다.','물놀이·외출·낯선 사람 관련 약속 복습','beforeSummer'),
  A('LIFE-09','life','유괴 및 미아사고 방지',true,'유괴 예방','낯선 사람의 부탁은 거절해요','낯선 사람의 부탁이나 유인을 거절할 수 있다.','“싫어요, 안 돼요” 말하기, 보호자에게 알리기',9),
  A('LIFE-10','life','신체활동 안전',true,'야외활동 안전','가을 산책·야외활동 안전','야외활동 중 다치지 않는 방법을 안다.','벌·뱀·미끄러운 길 조심, 모자·물 챙기기',10),
  A('LIFE-11','life','시설 및 제품이용 안전',true,'난방기구 안전','뜨거운 물건과 난방기구 조심','난방기구와 뜨거운 물건 가까이 가지 않는다.','난로·전기장판·뜨거운 음식 조심하기',11),
  A('LIFE-12','life','유괴 및 미아사고 방지',true,'방학 중 안전','겨울방학 안전 약속','겨울방학 동안 지킬 안전 약속을 정한다.','외출·난방·빙판길 약속 복습','beforeWinter'),
  A('LIFE-13','life','시설 및 제품이용 안전',true,'안전수칙 복습','한 해 생활안전 약속 복습','한 해 동안 배운 생활안전 약속을 다시 확인한다.','안전 약속 퀴즈, 다음 반에서도 지킬 약속 정하기','end'),
  A('LIFE-14','life','신체활동 안전',true,'신체활동 안전','몸을 움직이기 전 준비운동','신체활동 전에 준비운동을 하는 습관을 기른다.','준비운동 동작 익히기','*'),

  A('TRAF-01','traffic','자동차 안전',true,'통학버스 안전','통학버스 안전하게 타고 내리기','통학버스 승하차 약속을 지킨다.','안전띠 매기, 차례로 내리기, 버스 주변에 서 있지 않기','start'),
  A('TRAF-02','traffic','보행자 안전',true,'등·하원 교통안전','등·하원길 안전하게 걸어요','보호자와 함께 안전하게 걷는 방법을 안다.','손잡고 걷기, 인도로 걷기, 골목길 조심',3),
  A('TRAF-03','traffic','보행자 안전',true,'횡단보도 건너기','신호등과 횡단보도 건너기','신호를 확인하고 횡단보도를 건넌다.','멈추고·보고·건너기, 초록불 깜빡일 때 기다리기',4),
  A('TRAF-04','traffic','보행자 안전',true,'교통 표지판','교통안전 표지판 알기','생활 속 교통안전 표지판의 뜻을 안다.','어린이보호구역·횡단보도 표지 찾기',5),
  A('TRAF-05','traffic','자전거 안전',true,'자전거·킥보드','자전거·킥보드 안전하게 타기','보호 장비를 갖추고 탄다.','헬멧·보호대 착용, 찻길에서 타지 않기',6),
  A('TRAF-06','traffic','자동차 안전',true,'차량 탑승 안전','자동차에서는 꼭 안전띠','차에 탈 때 카시트와 안전띠를 사용한다.','카시트·안전띠, 창밖으로 손 내밀지 않기',7),
  A('TRAF-07','traffic','대중교통 안전',true,'대중교통 이용','버스·지하철 안전하게 이용해요','대중교통 이용 약속을 안다.','손잡이 잡기, 승강장 안전선 지키기',9),
  A('TRAF-08','traffic','보행자 안전',true,'야외활동 교통안전','가을 나들이 길 교통안전','나들이 길에서 차를 조심한다.','주차장·차 뒤는 위험해요, 줄 맞춰 걷기',10),
  A('TRAF-09','traffic','보행자 안전',true,'어두운 길 안전','어두운 날 눈에 띄게 걸어요','날이 일찍 어두워질 때 안전하게 걷는다.','밝은 옷·반사 스티커, 어른과 함께 다니기',11),
  A('TRAF-10','traffic','보행자 안전',true,'빙판길 안전','눈길·빙판길 조심해서 걸어요','미끄러운 길을 안전하게 걷는다.','주머니에서 손 빼고 걷기, 뛰지 않기',12),
  A('TRAF-11','traffic','자동차 안전',true,'차량 주변 안전','차 뒤와 주차장은 위험해요','차량 사각지대를 이해한다.','운전자가 볼 수 없는 곳 알아보기','*'),

  A('VIOL-01','violence','학교폭력',true,'또래 관계','친구와 사이좋게 지내요','친구와 서로 존중하며 지낸다.','친구 마음 알아보기, 함께 노는 약속',3),
  A('VIOL-02','violence','성폭력',true,'몸의 소중함','내 몸은 소중해요','내 몸의 소중함과 개인 공간을 안다.','내 몸·네 몸 존중하기, 개인 공간 놀이',4),
  A('VIOL-03','violence','성폭력',true,'좋은 느낌·싫은 느낌','좋은 느낌, 싫은 느낌 말하기','싫은 접촉을 분명하게 표현한다.','느낌 카드, “싫어요” 연습',5),
  A('VIOL-04','violence','아동학대',true,'도움 요청','도움이 필요할 때 어른에게 말해요','믿을 수 있는 어른에게 도움을 요청한다.','도와줄 어른 찾기, 비밀로 하면 안 되는 일',6),
  A('VIOL-05','violence','학교폭력',true,'괴롭힘 예방','친구가 싫어하는 장난은 그만','장난과 괴롭힘을 구별한다.','친구가 싫다고 하면 멈추기',9),
  A('VIOL-06','violence','성폭력',true,'신변 보호','싫어요, 안 돼요, 도와주세요','위험한 상황에서 자신을 보호한다.','역할놀이로 거절하고 도움 요청하기',10),
  A('VIOL-07','violence','학교폭력',true,'갈등 해결','다툼은 말로 해결해요','다툼이 생기면 말로 마음을 전한다.','감정 말하기, 사과하고 화해하기',11),
  A('VIOL-08','violence','아동학대',true,'안전 지원망','나를 지켜 주는 사람들','나를 도와주는 사람과 기관을 안다.','가족·선생님·경찰관, 112 알기',12),
  A('VIOL-09','violence','학교폭력',true,'배려','다른 친구의 마음 존중하기','서로 다른 점을 존중한다.','다름 존중 그림책 활동','*'),

  A('DRUG-01','drug','약물중독',true,'약의 바른 사용','약은 어른과 함께 먹어요','약은 보호자·선생님이 줄 때만 먹는다.','약과 사탕 구별하기, 약 함부로 먹지 않기',4),
  A('DRUG-02','drug','약물중독',true,'유해 물질 구별','먹으면 안 되는 것을 구별해요','세제·화학제품을 먹거나 만지지 않는다.','생활 속 화학제품 찾기, 위험 표시 알기',5),
  A('DRUG-03','drug','약물중독',true,'흡연 예방','담배 연기는 몸에 해로워요','담배 연기가 몸에 해로움을 안다.','간접흡연 피하기, 깨끗한 공기 마시기',6),
  A('DRUG-04','drug','약물중독',true,'음주 예방','술은 어린이 몸에 해로워요','술이 어린이에게 해로움을 안다.','어린이가 마시면 안 되는 음료 알기',10),
  A('DRUG-05','drug','약물중독',true,'건강 습관','몸을 지키는 바른 습관','약물 오남용 예방 약속을 복습한다.','약·화학제품·술·담배 약속 정리',11),
  A('DRUG-06','drug','약물중독',true,'카페인 음료','어린이에게 맞는 음료 고르기','카페인 음료가 어린이에게 맞지 않음을 안다.','음료 분류 놀이','*'),

  A('CYBR-01','cyber','사이버중독',false,'미디어 사용 약속','스마트폰·영상 보는 시간 약속','미디어 사용 시간을 스스로 정한다.','타이머로 시간 지키기, 가정 연계 약속표',4),
  A('CYBR-02','cyber','사이버중독',false,'방학 중 미디어 사용','여름방학 미디어 사용 약속','방학에도 미디어 사용 약속을 지킨다.','하루 계획에 놀이·쉼 넣기','beforeSummer'),
  A('CYBR-03','cyber','사이버중독',false,'인터넷 안전','인터넷 속 낯선 사람 조심','인터넷에서 개인정보를 알려 주지 않는다.','이름·사진 함부로 올리지 않기',9),
  A('CYBR-04','cyber','사이버중독',false,'몸과 눈 건강','눈과 몸이 쉬는 시간','미디어 사용 후 몸과 눈을 쉬게 한다.','눈 체조, 바깥 놀이로 바꾸기',11),
  A('CYBR-05','cyber','사이버중독',false,'방학 중 미디어 사용','겨울방학 미디어 사용 약속','겨울방학 미디어 사용 약속을 정한다.','가족과 함께 정하는 미디어 약속','beforeWinter'),
  A('CYBR-06','cyber','사이버중독',false,'놀이 대안','화면 없이 재미있게 놀기','미디어 대신 즐길 수 있는 놀이를 찾는다.','전래 놀이·몸 놀이','*'),

  A('DISA-01','disaster','화재',false,'화재 대피','불이 나면 이렇게 대피해요','화재 시 대피 방법을 익힌다.','“불이야” 외치기, 낮은 자세로 대피 — 화재 대피 훈련',4,'화재'),
  A('DISA-02','disaster','자연재난',false,'지진 대피','지진이 나면 몸을 보호해요','지진 시 몸을 보호하고 대피한다.','책상 아래 몸 보호, 흔들림 멈춘 뒤 대피 — 지진 대피 훈련',5,'지진'),
  A('DISA-03','disaster','자연재난',false,'폭염·미세먼지','폭염과 미세먼지에 대비해요','더위·미세먼지에 맞는 행동을 안다.','물 마시기, 그늘 찾기, 마스크 쓰기',6),
  A('DISA-04','disaster','자연재난',false,'집중호우·태풍','집중호우와 태풍 안전','비바람이 심할 때 안전하게 행동한다.','물가·하천 가까이 가지 않기, 실내에 머물기',7),
  A('DISA-05','disaster','화재',false,'겨울철 화재 예방','겨울철 화재 예방과 대피 훈련','겨울철 불조심을 실천하고 대피를 연습한다.','난방기구 불조심, 소화기 위치 알기 — 화재 대피 훈련',11,'화재'),
  A('DISA-06','disaster','자연재난',false,'한파·대설','한파와 대설에 대비해요','추운 날 몸을 보호하는 방법을 안다.','따뜻한 옷차림, 눈 오는 날 외출 약속',12),
  A('DISA-07','disaster','사회재난',false,'감염병 예방','감염병을 예방하는 생활 습관','감염병 예방 수칙을 실천한다.','손 씻기, 기침 예절 — 감염병 대응 훈련','*','감염병'),

  A('JOB-01','job','직업안전의식',false,'안전을 지키는 직업','우리 동네 안전을 지키는 사람들','안전을 지키는 직업과 하는 일을 안다.','소방관·경찰관·안전요원 역할놀이',5),
  A('JOB-02','job','직업안전의식',false,'보호 장비와 안전 표지','일하는 곳의 안전 표지와 보호 장비','일터에서 쓰는 안전 장비와 표지를 안다.','안전모·안전화, 공사장 표지 알아보기',10),

  A('AID-01','aid','상황별 응급처치',true,'상처 처치와 도움 요청','다쳤을 때 이렇게 해요','다쳤을 때 어른에게 알리고 간단한 처치를 안다.','넘어지고 긁혔을 때, 코피 날 때 — 119 신고 놀이',6),
  A('AID-02','aid','상황별 응급처치',true,'화상·벌레 물림','데거나 벌레에 물렸을 때','화상·벌레 물림 때 해야 할 일을 안다.','흐르는 찬물로 식히기, 어른에게 바로 알리기',9)
];
const ACT = Object.fromEntries(ACTIVITIES.map(a => [a.id, a]));
/* 교육자료실 연결 레지스트리: 확인된 자료가 생기면 { 'MAT-xxx': {title, url} } 형태로 추가 */
const MATERIALS = {};

/* ---------- 4. 날짜 유틸 ---------- */
const DAY = 86400000;
const toT = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const toS = t => new Date(t).toISOString().slice(0, 10);
const addDays = (s, n) => toS(toT(s) + n * DAY);
const dow = s => new Date(toT(s)).getUTCDay(); // 0=일
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && toS(toT(s)) === s;
const weekKey = s => toS(toT(s) - ((dow(s) + 6) % 7) * DAY); // 그 주 월요일
function monthWeek(s) { // 'n월 m주' (월요일 시작, 그 달 첫 날이 속한 주 = 1주)
  const [y, m, d] = s.split('-').map(Number);
  const first = dow(`${y}-${String(m).padStart(2, '0')}-01`);
  return { month: m, week: Math.floor((d - 1 + (first + 6) % 7) / 7) + 1 };
}
const inRange = (s, a, b) => s >= a && s <= b;

/* ---------- 5. 교육 가능일 ---------- */
function cleanVacations(sch) {
  const list = [];
  if (sch.summer && isDate(sch.summer.start) && isDate(sch.summer.end)) list.push({ kind: 'summer', name: '여름방학', ...sch.summer });
  if (sch.winter && isDate(sch.winter.start) && isDate(sch.winter.end)) list.push({ kind: 'winter', name: '겨울방학', ...sch.winter });
  (sch.others || []).forEach((v, i) => { if (v && isDate(v.start) && isDate(v.end)) list.push({ kind: 'other', name: v.name || `기타 방학 ${i + 1}`, start: v.start, end: v.end }); });
  return list;
}
function checkSchedule(sch) {
  const errs = [], warns = [];
  if (!isDate(sch.start) || !isDate(sch.end)) errs.push('교육 시작일과 종료일을 모두 선택해 주세요.');
  else if (sch.start > sch.end) errs.push('교육 종료일이 시작일보다 빠릅니다.');
  const halves = [['summer', '여름방학'], ['winter', '겨울방학']];
  for (const [k, n] of halves) {
    const v = sch[k] || {};
    if ((v.start && !v.end) || (!v.start && v.end)) errs.push(`${n}의 시작일과 종료일을 모두 선택하거나 모두 비워 주세요.`);
    if (isDate(v.start) && isDate(v.end) && v.start > v.end) errs.push(`${n} 종료일이 시작일보다 빠릅니다.`);
  }
  (sch.others || []).forEach((v, i) => {
    if ((v.start && !v.end) || (!v.start && v.end)) errs.push(`기타 방학 ${i + 1}의 시작일과 종료일을 모두 선택해 주세요.`);
    if (isDate(v.start) && isDate(v.end) && v.start > v.end) errs.push(`기타 방학 ${i + 1}의 종료일이 시작일보다 빠릅니다.`);
  });
  if (!errs.length) {
    for (const v of cleanVacations(sch)) if (v.end < sch.start || v.start > sch.end) warns.push(`${v.name} 기간이 교육 기간 밖에 있습니다.`);
    if (sch.start < HOLIDAY_RANGE.from || sch.end > HOLIDAY_RANGE.to)
      warns.push(`공휴일 데이터는 ${HOLIDAY_RANGE.from} ~ ${HOLIDAY_RANGE.to} 범위만 들어 있습니다. 범위 밖의 공휴일은 제외되지 않으니 직접 확인해 주세요.`);
    if (sch.end >= HOLIDAY_PROVISIONAL_FROM) warns.push('2028년 공휴일은 월력요항 공고 전 예상값입니다. 공고 후 다시 확인해 주세요.');
  }
  return { errs, warns };
}
function computeDays(sch) {
  const vac = cleanVacations(sch);
  const days = [], excluded = { weekend: 0, holiday: [], vacation: 0 };
  const info = {};
  for (let s = sch.start; s <= sch.end; s = addDays(s, 1)) {
    const w = dow(s);
    const v = vac.find(x => inRange(s, x.start, x.end));
    if (w === 0 || w === 6) { excluded.weekend++; info[s] = { type: 'weekend' }; continue; }
    if (v) { excluded.vacation++; info[s] = { type: 'vacation', name: v.name }; continue; }
    if (HOLIDAYS[s]) { excluded.holiday.push({ date: s, name: HOLIDAYS[s] }); info[s] = { type: 'holiday', name: HOLIDAYS[s] }; continue; }
    days.push(s); info[s] = { type: 'edu' };
  }
  return { days, excluded, info, vacations: vac };
}
const isEduDay = (sch, s) => isDate(s) && inRange(s, sch.start, sch.end) && dow(s) % 6 !== 0 &&
  !HOLIDAYS[s] && !cleanVacations(sch).some(v => inRange(s, v.start, v.end));

/* ---------- 6. 학기 구분 제안 ----------
   여름방학이 있으면 방학 다음 날, 없으면 9월 1일을 2학기 시작일로 제안 */
function proposeSem2Start(sch) {
  const sv = sch.summer;
  let s = (sv && isDate(sv.end)) ? addDays(sv.end, 1) : `${sch.start.slice(0, 4)}-09-01`;
  if (s <= sch.start || s > sch.end) s = toS(toT(sch.start) + Math.floor((toT(sch.end) - toT(sch.start)) / 2 / DAY) * DAY);
  return s;
}
const semOf = (s, sem2Start) => (s < sem2Start ? 1 : 2);

/* ---------- 7. 연간 계획 생성 ---------- */
function targetDate(when, sch) {
  const vac = cleanVacations(sch);
  const sum = vac.find(v => v.kind === 'summer'), win = vac.find(v => v.kind === 'winter');
  const y0 = +sch.start.slice(0, 4), m0 = +sch.start.slice(5, 7);
  if (when === 'start') return sch.start;
  if (when === 'end') return sch.end;
  if (when === 'beforeSummer') return sum ? addDays(sum.start, -1) : `${y0}-07-15`;
  if (when === 'beforeWinter') return win ? addDays(win.start, -1) : `${y0}-12-20`;
  const y = when >= m0 ? y0 : y0 + 1;
  return `${y}-${String(when).padStart(2, '0')}-15`;
}
/* 학기별 편성 수: 교육 가능일 비율로 나누되 학기당 최소 횟수 보장 */
function splitUnits(total, minPer, d1, d2) {
  if (!d1) return [0, total];
  if (!d2) return [total, 0];
  let n1 = Math.round(total * d1 / (d1 + d2));
  n1 = Math.max(minPer, Math.min(total - minPer, n1));
  return [n1, total - n1];
}
function minPerSemFor(areaKey) {
  const g = GROUPS.find(x => x.key === AREA[areaKey].group);
  // 약물·사이버는 합쳐서 학기당 2회 → 각각 1회씩 보장
  return AREA[areaKey].group === 'addiction' ? Math.ceil(g.sem / 2) : g.sem;
}
const MAX_PER_DAY = 2; // 하루 최대 편성 단위활동 수(유아 부담 고려)
function generatePlan(sch, sem2Start) {
  const { days } = computeDays(sch);
  const s1 = days.filter(d => d < sem2Start), s2 = days.filter(d => d >= sem2Start);
  const pick = { 1: [], 2: [] };
  for (const a of PLAN_AREAS) {
    const pool = ACTIVITIES.filter(x => x.area === a.key && x.when !== '*')
      .map(x => ({ x, t: targetDate(x.when, sch) }))
      .sort((p, q) => p.t < q.t ? -1 : p.t > q.t ? 1 : 0)
      .slice(0, a.units);
    // 계절·생활주기 우선: 권장 시기가 속한 학기에 둡니다(예: 물놀이·여름방학 안전은 1학기 여름방학 전).
    // 한 학기가 학기당 최소 횟수에 못 미칠 때만, 학기 경계에 가장 가까운 활동을 옮깁니다(시기 고정 활동 제외).
    const m = minPerSemFor(a.key);
    if (!s1.length || !s2.length) { pool.forEach(p => pick[s1.length ? 1 : 2].push(p)); continue; }
    const b1 = pool.filter(p => p.t < sem2Start), b2 = pool.filter(p => p.t >= sem2Start);
    const fixed = p => p.x.when === 'start' || p.x.when === 'end' || p.x.when === 'beforeSummer' || p.x.when === 'beforeWinter';
    while (b1.length < m && b2.length > m) { const i = b2.findIndex(p => !fixed(p)); b1.push(b2.splice(i < 0 ? 0 : i, 1)[0]); }
    while (b2.length < m && b1.length > m) { let i = -1; for (let k = b1.length - 1; k >= 0; k--) if (!fixed(b1[k])) { i = k; break; } b2.unshift(b1.splice(i < 0 ? b1.length - 1 : i, 1)[0]); }
    b1.forEach(p => pick[1].push(p)); b2.forEach(p => pick[2].push(p));
  }
  // 한 학기가 주 평균 2회를 넘게 붐비고 다른 학기보다 붐빌 때만, 경계에 가까운 활동부터 옮겨 부담을 나눕니다.
  if (s1.length && s2.length) {
    const w1 = new Set(s1.map(weekKey)).size, w2 = new Set(s2.map(weekKey)).size;
    const fixedW = p => ['start', 'end', 'beforeSummer', 'beforeWinter'].includes(p.x.when);
    const cnt = (sem, area) => pick[sem].filter(p => p.x.area === area).length;
    for (let guard = 0; guard < 60; guard++) {
      const l1 = pick[1].length / w1, l2 = pick[2].length / w2;
      let from = 0;
      if (l2 > 2 && l2 > l1 + 1 / w1) from = 2; else if (l1 > 2 && l1 > l2 + 1 / w2) from = 1;
      if (!from) break;
      const to = from === 1 ? 2 : 1;
      const cand = pick[from].filter(p => !fixedW(p) && cnt(from, p.x.area) > minPerSemFor(p.x.area))
        .sort((p, q) => from === 2 ? (p.t < q.t ? -1 : 1) : (p.t > q.t ? -1 : 1));
      if (!cand.length) break;
      pick[from].splice(pick[from].indexOf(cand[0]), 1); pick[to].push(cand[0]);
    }
  }
  const rows = [], unplaced = [];
  for (const sem of [1, 2]) {
    const list = sem === 1 ? s1 : s2;
    const acts = pick[sem];
    if (!acts.length) continue;
    if (!list.length) { acts.forEach(p => unplaced.push(p.x.id)); continue; }
    const weeks = new Set(list.map(weekKey)).size;
    const weekCap = Math.max(2, Math.ceil(acts.length / weeks));   // 주 1~2회 우선
    const dayCap = Math.min(MAX_PER_DAY, Math.max(1, Math.ceil(acts.length / list.length))); // 기간이 짧으면 하루 최대 2개
    const dayN = {}, weekN = {};
    const lo = list[0], hi = list[list.length - 1];
    acts.forEach(p => { p.c = p.t < lo ? lo : p.t > hi ? hi : p.t; });
    acts.sort((p, q) => p.c < q.c ? -1 : p.c > q.c ? 1 : 0);
    for (const p of acts) {
      let idx = list.findIndex(d => d >= p.c); if (idx < 0) idx = list.length - 1;
      // ‘방학 직전’ 활동은 목표일 이전의 가장 가까운 교육일부터 찾습니다(방학 뒤로 밀리지 않게).
      const before = p.x.when === 'beforeSummer' || p.x.when === 'beforeWinter';
      if (before) { let k = -1; for (let i = list.length - 1; i >= 0; i--) if (list[i] <= p.c) { k = i; break; } if (k >= 0) idx = k; }
      let placed = null;
      for (const cap of [weekCap, Infinity]) {
        for (let k = 0; k < list.length * 2 && !placed; k++) {
          const j = before ? (k <= idx ? idx - k : k) : idx + (k % 2 ? -(k + 1) / 2 : k / 2);
          if (j < 0 || j >= list.length) continue;
          const d = list[j];
          if ((dayN[d] || 0) < dayCap && (weekN[weekKey(d)] || 0) < cap) placed = d;
        }
        if (placed) break;
      }
      if (!placed) { unplaced.push(p.x.id); continue; }
      dayN[placed] = (dayN[placed] || 0) + 1; weekN[weekKey(placed)] = (weekN[weekKey(placed)] || 0) + 1;
      rows.push({ uid: 'r' + rows.length + '-' + p.x.id, date: placed, activityId: p.x.id });
    }
  }
  rows.sort(byDate);
  return { rows, unplaced };
}
const byDate = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.uid < b.uid ? -1 : 1;

/* ---------- 8. 기준 검증 (계획 기준 — 실제 실시 여부와 무관) ---------- */
function validate(sch, sem2Start, rows) {
  const units = Object.fromEntries(PLAN_AREAS.map(a => [a.key, 0]));
  const sess = Object.fromEntries(GROUPS.map(g => [g.key, { 1: 0, 2: 0 }]));
  const drills = { 1: new Set(), 2: new Set() };
  const invalid = [];
  for (const r of rows) {
    const a = ACT[r.activityId]; if (!a) continue;
    if (!isEduDay(sch, r.date)) { invalid.push(r.uid); continue; } // 교육 가능일이 아닌 날은 집계하지 않음
    units[a.area] += a.units;
    const sem = semOf(r.date, sem2Start);
    sess[AREA[a.area].group][sem]++;
    if (a.drill) drills[sem].add(a.drill);
  }
  const areas = PLAN_AREAS.map(a => ({ ...a, planned: units[a.key], short: Math.max(0, a.units - units[a.key]) }));
  const groups = GROUPS.map(g => {
    const planned = areas.filter(a => a.group === g.key).reduce((s, a) => s + a.planned, 0);
    const subShort = areas.filter(a => a.group === g.key).reduce((s, a) => s + a.short, 0);
    return { ...g, planned, short: subShort, s1: sess[g.key][1], s2: sess[g.key][2],
      semOk: sess[g.key][1] >= g.sem && sess[g.key][2] >= g.sem };
  });
  const drillTypes = new Set([...drills[1], ...drills[2]]);
  const total = areas.reduce((s, a) => s + a.planned, 0);
  const shortTotal = areas.reduce((s, a) => s + a.short, 0);
  const result = {
    required: STANDARD.total, total, shortTotal, areas, groups, invalid,
    sem1Total: groups.reduce((s, g) => s + g.s1, 0), sem2Total: groups.reduce((s, g) => s + g.s2, 0),
    drill: { types: [...drillTypes], ok: drillTypes.size >= STANDARD.drillTypesMin, s1: [...drills[1]], s2: [...drills[2]] },
    unitsOk: shortTotal === 0, semOk: groups.every(g => g.semOk)
  };
  result.ok = result.unitsOk && result.semOk && result.drill.ok && invalid.length === 0;
  return result;
}

/* 부족한 조건 안내 문장 */
function shortageNotes(v, unplaced) {
  const n = [];
  if (unplaced && unplaced.length) n.push(`교육 가능일이 부족해 ${unplaced.length}개 활동을 배정하지 못했습니다.`);
  for (const a of v.areas) if (a.short) n.push(`${a.name} ${a.short}단위활동 부족`);
  for (const g of v.groups) {
    if (g.s1 < g.sem) n.push(`${g.name}: 1학기 ${g.s1}회 편성 (학기당 ${g.sem}회 이상 필요)`);
    if (g.s2 < g.sem) n.push(`${g.name}: 2학기 ${g.s2}회 편성 (학기당 ${g.sem}회 이상 필요)`);
  }
  if (!v.drill.ok) n.push(`재난 대비 훈련 ${v.drill.types.length}종류 편성 (매 학년도 2종류 이상 필요)`);
  if (v.invalid.length) n.push(`교육 가능일이 아닌 날짜에 놓인 활동 ${v.invalid.length}개 (집계에서 제외됨)`);
  return n;
}

const PlanEngine = { STANDARD, PLAN_AREAS, GROUPS, AREA, HOLIDAYS, HOLIDAY_RANGE, ACTIVITIES, ACT, MATERIALS,
  isDate, addDays, dow, weekKey, monthWeek, checkSchedule, computeDays, isEduDay, cleanVacations,
  proposeSem2Start, semOf, generatePlan, validate, shortageNotes, byDate };
if (typeof module !== 'undefined' && module.exports) module.exports = PlanEngine;
else root.PlanEngine = PlanEngine;
})(typeof window !== 'undefined' ? window : globalThis);
