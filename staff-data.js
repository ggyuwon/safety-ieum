/* 안전이음 — ⑤ 교직원 안전교육·연수 데이터 (과정 추가·수정은 이 파일에서 합니다)
   확인일 2026-12-13. 확인되지 않은 항목은 '공식 홈페이지 확인 필요'로 둡니다.
   과정 카드 필드: name 과정명, org 교육기관, who 교육 대상, hours 교육시간, cycle 이수 주기, mode 온라인/대면 실습,
   fee 교육비, apply 개인·단체 신청, cert 이수증, legal 법정교육 인정, src 출처, link 신청 바로가기, search 검색어(직접 링크가 없을 때). */
(function () {
  const ASK = '공식 홈페이지 확인 필요', D = '2026-12-13';
  const S = {
    gosi: { t: '학교안전지원시스템 — 교직원 안전연수 소개(「학교안전교육 실시 기준 등에 관한 고시」 제4조)', u: 'https://www.schoolsafe24.or.kr/front/contents/10009/cntntsView.do?menuSn=371&upperMenuSn=148' },
    gosiLaw: { t: '국가법령정보센터 — 학교안전교육 실시 기준 등에 관한 고시(교육부고시 제2023-33호)', u: 'https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000230598' },
    gosiNotice: { t: '교육부 — 「학교안전교육 실시 기준 등에 관한 고시」 일부개정(안) 행정예고(2026. 9. 16.)', u: 'https://www.moe.go.kr/boardCnts/list.do?type=default&page=3&m=0304&prntBoardID=0&searchType=S&s=moe&prntBoardSeq=0&prntLev=0&boardID=141' },
    gangnam: { t: '강남서초교육지원청 — 법정의무교육 근거', u: 'https://use.go.kr/usgne/schsuprt/schsystem/schsystem8/schsystem8_01.jsp' },
    neti: { t: '중앙교육연수원 — 원격교육 연수 운영 과정 세부 현황', u: 'https://www.neti.go.kr/hp/hm/htmlConvert.do?menuId=1000005928' },
    netiAlways: { t: '중앙교육연수원 — 2026년 원격연수 상시과정 수강 방법', u: 'https://www.neti.go.kr/hp/hm/htmlConvert.do?menuId=3000001728' },
    seti: { t: '서울특별시교육청교육연수원 누리집(2026년 교원 원격연수 수강 신청 마감 2026. 12. 11. 안내)', u: 'https://www.seti.go.kr/' },
    setiLegal: { t: '서울특별시교육청교육연수원 — 법정의무연수 수강과정(교원): 안전교육·3년마다 15시간 이상', u: 'https://www.seti.go.kr/hp/hm/htmlConvert.do?menuId=3000001407' },
    setiStaffLegal: { t: '서울특별시교육청교육연수원 — 법정의무연수(아동학대예방 및 신고의무교육)', u: 'https://www.seti.go.kr/hp/hm/htmlConvert.do?menuId=3000000981' },
    setiStaff: { t: '서울특별시교육청교육연수원 — 일반직·사립직원·공무직 교육신청(안전교육 과정 목록)', u: 'https://www.seti.go.kr/hp/hm/htmlConvert.do?menuId=3000000919' },
    rta53: { t: '찾기쉬운 생활법령정보(법제처) — 통학버스의 안전관리(도로교통법 제53조의3 안전교육 안내)', u: 'https://www.easylaw.go.kr/CSA/template/hwp/csm/631/2-2-5-17/parsed/content.view.html' },
    rta31: { t: '국가법령정보센터 — 도로교통법 시행령 제31조의2(정기 안전교육 기간·3시간 이상)', u: 'https://www.law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1000560844' },
    rtaForm: { t: '도로교통법 시행규칙 별지 제20호의5서식 어린이통학버스 안전교육 확인증(동승보호자용)', u: 'https://www.law.go.kr/LSW/flDownload.do?flSeq=168841065' },
    koroadGuide: { t: '한국도로교통공단 안전운전 통합민원 — 어린이통학버스 안전교육 안내(교육 대상·신규·정기·3시간)', u: 'https://www.safedriving.or.kr/geGuide/selectGeGuide05.do' },
    shl: { t: '국가법령정보센터 — 학교보건법 제9조의2(보건교육 등)', u: 'https://www.law.go.kr/LSW//lsInfoP.do?lsiSeq=269887&chrClsCd=010202&urlMode=lsInfoP&efYd=20250919&ancYnChk=0' },
    shlR: { t: '국가법령정보센터 — 학교보건법 시행규칙 제10조·별표 9(응급처치교육의 계획·내용 및 시간)', u: 'https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%ED%95%99%EA%B5%90%EB%B3%B4%EA%B1%B4%EB%B2%95%EC%8B%9C%ED%96%89%EA%B7%9C%EC%B9%99/%EC%A0%9C3%EC%A1%B0' },
    child: { t: '행정안전부 — 어린이안전관리에 관한 법률(어린이이용시설 종사자 안전교육)', u: 'https://www.mois.go.kr/frt/sub/a06/b10/childSafety/screen.do' },
    childDecree: { t: '국가법령정보센터 — 어린이안전관리에 관한 법률 시행령 제9조(안전교육의 방법 등)', u: 'https://www.law.go.kr/LSW/lumLsLinkPop.do?lspttninfSeq=161781&chrClsCd=010202' },
    bogun: { t: '서울특별시교육청보건안전진흥원 — 심폐소생술 교육 안내', u: 'https://bogun.sen.go.kr/fus/MI000000000000000429/html/cont0010v.do' },
    seoulcpr: { t: '서울특별시 심폐소생술 교육(서울특별시 응급의료지원단) — 교육기관 안내', u: 'http://seoulcpr.co.kr/content/content.asp?FolderName=sub01&filename=sub01_03' },
    seoulcprHow: { t: '서울특별시 심폐소생술 교육 — 신청 방법·이수증', u: 'http://www.seoulcpr.co.kr/content/content.asp?FolderName=sub02&filename=sub02_01' },
    yeyakMapo: { t: '서울시 공공서비스예약 — 마포구 심폐소생술 교육(보건소)', u: 'https://yeyak.seoul.go.kr/web/reservation/selectReservView.do?rsv_svc_id=S220701094805313861' },
    yeyakStory: { t: '내 손안에 서울 — 공공서비스예약으로 심폐소생술 배웠어요(2026. 7. 20.)', u: 'https://mediahub.seoul.go.kr/archives/2018756' },
    fireMulti: { t: '서울소방재난본부 안전교육·훈련 예약 포털', u: 'https://firesafety.eseoul.go.kr/multi/' },
    fireVisit: { t: '서울소방재난본부 — 법정 의무교육 대상 찾아가는 응급처치교육 신청 안내(2026)', u: 'https://news.seoul.go.kr/safe/archives/518619' },
    fireCourse: { t: '서울소방재난본부 — 소방안전교육(과정)·출장 소방안전교육', u: 'https://fire.seoul.go.kr/knfs/pages/cnts.do;WLJSESSIONID=LbipJ2vbJkkhIECLNOH6b0J2fsYyNgVyazjr-98Z67H6Oeid1iLN!-669858195?id=1040' },
    educare: { t: '한국영유아보육·교육진흥원 어린이이용시설 종사자 안전교육 안내(2026)', u: 'https://www.gyeongju.go.kr/design/ko/popup/popup_260812.pdf' }
  };

  /* ① 교직원 안전교육 */
  const staff = {
    id: 'staff', title: '교직원 안전교육', icon: 'staff', bg: '#DDEBD5', accent: '#2F7A5E',
    lead: '「학교안전사고 예방 및 보상에 관한 법률」 제8조와 「학교안전교육 실시 기준 등에 관한 고시」 제4조에 따른 교직원 안전교육 기준이에요.',
    rules: [
      { who: '교직원', rule: '3년마다 15시간 이상', note: '고시 제4조제1항' },
      { who: '3년 미만 계약을 체결해 종사하는 사람', rule: '매 학기 2시간 이상', note: '고시 제4조제2항' },
      { who: '교육활동참여자', rule: '매 학년도 1회 이상', note: '고시 제4조제3항 — 학교(유치원)의 장이 교육활동참여자 안전교육 계획을 세워 실시해요.' }
    ],
    details: [
      '적용 대상: 고시는 「학교안전사고 예방 및 보상에 관한 법률」의 ‘학교’에 적용되며, 「유아교육법」에 따른 유치원이 포함돼요.',
      '현재 시행 고시: 교육부고시 제2023-33호(2023. 10. 16. 일부개정·시행)를 국가법령정보센터에서 확인했어요.',
      '교육부가 2026. 9. 16. 이 고시의 일부개정(안)을 행정예고했어요. 개정 내용과 확정·시행 여부는 아직 확인하지 못했으니 국가법령정보센터의 최신 고시를 꼭 확인해 주세요.',
      '이수 인정 방법(어떤 연수를 15시간에 합산할지, 학교 자체 연수 인정 등)은 교육청·유치원 안전교육 담당자의 안내를 따라 주세요.'
    ],
    ruleSrc: [S.gosi, S.gosiLaw, S.gangnam, S.gosiNotice],
    topics: [
      { t: '교직원 종합 안전교육', c: ['neti-safe-school', 'neti-experience'] },
      { t: '유치원 안전사고 예방', c: ['neti-kinder-pe'], note: '‘유치원 안전사고 예방’이라는 이름의 과정은 찾지 못했어요. 유치원 교원용으로 확인된 학교안전 과정을 연결했어요.' },
      { t: '유치원 체육활동 안전사고 예방', c: ['neti-kinder-pe', 'seti-kinder-pe'] },
      { t: '재난사고 예방 및 대응', c: ['seti-disaster'] },
      { t: '학교안전사고 사례와 사안처리', c: ['seti-case'] },
      { t: '학교안전계획 수립', c: ['neti-plan', 'neti-plan4'] },
      { t: '계약제 교직원 안전교육', c: ['neti-contract1', 'neti-contract2'] },
      { t: '아동학대 예방(별도 법정교육)', c: ['seti-child'] },
      { t: '응급처치 이론(온라인)', c: ['seti-cpr'], note: '대면 실습은 ‘심폐소생술 및 응급처치 교육’ 메뉴의 교육기관에서 받아요.' }
    ],
    courses: [
      { id: 'neti-kinder-pe', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)체육활동 안전사고 예방(유치원 교원용)', org: '중앙교육연수원(개발: 교육부 교육안전정책과)', who: '유치원 교원, 학교관계자', hours: '15차시 (교원 15시간, 교원 외 15시간)', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수)', fee: '무료 — 2026년 중앙교육연수원 원격연수 안내 기준(2027년 운영은 확인 필요)', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준) — 이수증 출력 방법은 연수원 안내 확인', legal: '과정 목록에 ‘법정의무’로 표시된 학교안전 과정 — 15시간 합산 인정은 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)체육활동 안전사고 예방(유치원 교원용)', src: [S.neti] },
      { id: 'neti-safe-school', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)안전한 학교 실현을 위한 교직원 안전교육', org: '중앙교육연수원(개발: 경기도교육청남부연수원)', who: '교원, 학교관계자', hours: '15차시', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '학교안전 과정 — 15시간 합산 인정은 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)안전한 학교 실현을 위한 교직원 안전교육', src: [S.neti] },
      { id: 'neti-experience', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)지역안전체험관을 통한 체험 중심 학교 안전교육', org: '중앙교육연수원', who: '교원, 학교관계자', hours: '15차시', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '학교안전 과정 — 15시간 합산 인정은 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)지역안전체험관을 통한 체험 중심 학교 안전교육', src: [S.neti] },
      { id: 'neti-plan', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)학교안전지원시스템을 활용한 학교안전계획 수립 방법', org: '중앙교육연수원(개발: 교육부 교육안전정책과)', who: '유·초·중등 교원, 학교관계자', hours: '2차시', cycle: '필요 시(업무 담당자)', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '학교안전 과정 — 15시간 합산 인정은 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)학교안전지원시스템을 활용한 학교안전계획 수립 방법', src: [S.neti] },
      { id: 'neti-plan4', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)제4차 학교안전사고 예방 기본계획 이해', org: '중앙교육연수원(개발: 교육부 교육안전정책과)', who: '유·초·중등 교원, 학교관계자', hours: '2차시', cycle: '필요 시', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '학교안전 과정 — 15시간 합산 인정은 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)제4차 학교안전사고 예방 기본계획 이해', src: [S.neti] },
      { id: 'neti-contract1', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)계약제 교직원(3년 미만)을 위한 학교안전교육의 이해', org: '중앙교육연수원', who: '교원, 공무직, 강사·보육교사, 학교직원', hours: '2차시', cycle: '매 학기 2시간 이상(3년 미만 계약 종사자)', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '계약제 교직원 학기별 2시간 기준용 과정 — 인정 여부는 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)계약제 교직원(3년 미만)을 위한 학교안전교육의 이해', src: [S.neti] },
      { id: 'neti-contract2', status: '2026년 과정 신청 마감(2026. 12. 7.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(학교안전)계약제 교직원(3년 미만)을 위한 학교안전사고 사례 이해', org: '중앙교육연수원', who: '교원, 공무직, 강사·보육교사, 학교직원', hours: '2차시', cycle: '매 학기 2시간 이상(3년 미만 계약 종사자)', mode: '온라인(원격연수)', fee: '무료 — 2026년 원격연수 안내 기준', apply: '개인 신청', cert: '연수 이수 처리(중앙교육연수원 기준)', legal: '계약제 교직원 학기별 2시간 기준용 과정 — 인정 여부는 유치원 담당자 확인', link: S.neti.u, search: '(학교안전)계약제 교직원(3년 미만)을 위한 학교안전사고 사례 이해', src: [S.neti] }
      ,{ id: 'seti-kinder-pe', status: '2026년 과정 신청 마감(2026. 12. 11.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(유치원)체육활동 안전사고 예방(유치원 교원용)', org: '서울특별시교육청교육연수원', who: '유치원 교원', hours: '공식 홈페이지 확인 필요 — 연수원 안내: 안전교육은 콘텐츠 차시당 1시간 인정', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수)', fee: '무료(연수원 안내: 원격연수 전 과정 무료)', apply: '개인 신청(연수원 회원 로그인)', cert: '공식 홈페이지 확인 필요', legal: '연수원 법정의무연수 안내에서 ‘안전교육(3년마다 15시간 이상)’ 과정으로 분류 — 실제 인정은 유치원 담당자 확인', link: S.setiLegal.u, search: '(유치원)체육활동 안전사고 예방', src: [S.setiLegal, S.seti] },
      { id: 'seti-disaster', status: '2026년 과정 신청 마감(2026. 12. 11.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(교원)(안전)학교재난사고의 예방과 대응', org: '서울특별시교육청교육연수원', who: '교원', hours: '공식 홈페이지 확인 필요 — 안전교육은 콘텐츠 차시당 1시간 인정', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수, 상시과정)', fee: '무료(연수원 안내)', apply: '개인 신청(연수원 회원 로그인)', cert: '공식 홈페이지 확인 필요', legal: '연수원 법정의무연수 안내에서 ‘안전교육(3년마다 15시간 이상)’ 과정으로 분류 — 실제 인정은 유치원 담당자 확인', link: S.setiLegal.u, search: '학교재난사고', src: [S.setiLegal, S.seti] },
      { id: 'seti-case', status: '2026년 과정 신청 마감(2026. 12. 11.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(교원)(안전)사례로 보는 학교안전사고 예방과 사안처리', org: '서울특별시교육청교육연수원', who: '교원', hours: '공식 홈페이지 확인 필요 — 안전교육은 콘텐츠 차시당 1시간 인정', cycle: '3년마다 15시간 이상 기준에 합산', mode: '온라인(원격연수)', fee: '무료(연수원 안내)', apply: '개인 신청(연수원 회원 로그인)', cert: '공식 홈페이지 확인 필요', legal: '연수원 법정의무연수 안내에서 ‘안전교육(3년마다 15시간 이상)’ 과정으로 분류 — 실제 인정은 유치원 담당자 확인', link: S.setiLegal.u, search: '사례로 보는 학교안전사고', src: [S.setiLegal, S.seti] },
      { id: 'seti-child', status: '2026년 과정 신청 마감(2026. 12. 11.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '(유치원)교원을 위한 아동학대 예방 및 신고 의무자 교육', org: '서울특별시교육청교육연수원', who: '유치원 교원(교직원)', hours: '2차시', cycle: '아동학대 신고의무자 교육 — 1시간 이상(아동복지법 시행령 제26조)', mode: '온라인(원격연수)', fee: '무료(연수원 안내)', apply: '개인 신청(연수원 회원 로그인)', cert: '공식 홈페이지 확인 필요', legal: '아동학대 신고의무자 법정교육 — 학교안전교육 15시간과는 별개의 법정교육이에요', link: S.setiStaffLegal.u, search: '아동학대 예방 및 신고 의무자', src: [S.setiStaffLegal] },
      { id: 'seti-cpr', status: '2026년 과정 신청 마감(2026. 12. 11.) — 2027년 개설 일정은 연수원 공지 확인 필요', name: '심폐소생술 및 응급처치 교육 · 4분의 기적 심폐소생술', org: '서울특별시교육청교육연수원', who: '일반직·사립학교 직원·교육공무직(연수원 ‘일반직/사립직원/공무직 교육신청’ 메뉴)', hours: '공식 홈페이지 확인 필요', cycle: '필요 시', mode: '온라인(원격교육) — 이론만', fee: '무료(연수원 안내)', apply: '개인 신청(연수원 회원 로그인)', cert: '공식 홈페이지 확인 필요', legal: '온라인 이론 과정이에요. 학교보건법(실습 2시간 포함 3시간 이상)·어린이안전관리법(실습 2시간 이상) 응급처치교육은 대면 실습을 따로 받아야 해요', link: S.setiStaff.u, search: '심폐소생술', src: [S.setiStaff] }
    ],
    orgs: [
      { name: '중앙교육연수원', u: 'https://www.neti.go.kr/', how: '원격연수 과정 검색에서 아래 과정명을 그대로 입력해 신청해요.', note: '2026년 상시과정 신청은 12. 7.에 마감됐고 수강은 12. 10.까지였어요(연수원 안내). 2027년 과정 개설 일정은 연수원 공지를 확인해 주세요.', src: S.netiAlways },
      { name: '서울특별시교육청교육연수원', u: 'https://www.seti.go.kr/', how: '연수안내/신청 → 법정의무연수에서 안전교육 과정을 찾거나, 원격과정에서 과정명으로 검색해요. 중앙교육연수원과 같은 이름의 학교안전 과정(지역안전체험관, 안전한 학교 실현 등)도 함께 운영해요.', note: '2026년 교원 원격연수 수강 신청은 2026. 12. 11.에 마감됐어요(교육은 12. 18.까지). 2027년 개설 일정은 연수원 공지를 확인해 주세요.', src: S.seti },
      { name: '학교안전지원시스템', u: 'https://www.schoolsafe24.or.kr/front/contents/10009/cntntsView.do?menuSn=371&upperMenuSn=148', how: '상단 메뉴 ‘안전교육 → 교직원 연수’에서 개설된 강의를 확인해요(교직원 회원가입 후 소속 학교 승인 필요).', note: '개별 과정 목록 주소는 확인하지 못했어요.', src: S.gosi }
    ]
  };

  /* ② 어린이통학버스 동승보호자 교육 */
  const bus = {
    id: 'bus', title: '어린이통학버스 동승보호자 교육', icon: 'bus', bg: '#D6E9F8', accent: '#2B6898',
    lead: '「도로교통법」 제53조의3에 따라 어린이통학버스에 함께 타는 보호자(동승보호자)는 안전교육을 받아야 해요. 이 페이지는 동승보호자 교육만 안내해요(운영자·운전자 교육 제외).',
    rules: [
      { who: '교육 대상', rule: '어린이통학버스 동승보호자', note: '도로교통법 제53조의3제1항' },
      { who: '교육시간', rule: '3시간', note: '한국도로교통공단 안내: 어린이 행동특성, 통학버스 운영 관련 법령, 주요 사고 사례 분석 등' },
      { who: '신규 안전교육', rule: '동승하기 전에', note: '도로교통법 제53조의3제2항제1호' },
      { who: '정기 안전교육', rule: '2년마다 — 직전 교육일부터 2년이 되는 날이 속하는 해의 1월 1일 ~ 12월 31일', note: '도로교통법 제53조의3제2항제2호, 시행령 제31조의2제2항' },
      { who: '확인증', rule: '안전교육 확인증(동승보호자용)을 통학버스 안에 비치', note: '시행령 제31조의2제5항제2호, 시행규칙 별지 제20호의5서식' }
    ],
    details: [
      '교육 실시 기관: 한국도로교통공단 또는 어린이교육시설등을 관리하는 주무기관의 장(시행령 제31조의2제1항).',
      '온라인 교육: 한국도로교통공단 교통안전교육센터에서 회원가입 후 온라인으로 수강해요.',
      '통학버스관리시스템은 학교안전지원시스템으로 옮겨졌고, 동승자 교육 수료 여부 등을 기관이 관리해요.'
    ],
    ruleSrc: [S.rta53, S.rta31, S.rtaForm, S.koroadGuide],
    courses: [
      { id: 'koroad-guard', name: '어린이통학버스 안전교육(동승보호자 과정)', org: '한국도로교통공단 교통안전교육센터', who: '어린이통학버스 동승보호자(신규·정기)', hours: '3시간', cycle: '신규: 동승 전 / 정기: 2년마다(법령이 정한 해의 1. 1. ~ 12. 31.)', mode: '온라인', fee: ASK, apply: '개인 신청(회원가입 후 수강)', cert: '어린이통학버스 안전교육 확인증(동승보호자용) — 차량 내부 비치', legal: '도로교통법 제53조의3에 따른 법정 의무교육', link: 'https://trafficedu.koroad.or.kr:8443/home/course/guardCourseIntro', linkNote: '공단 교육센터의 동승보호자 과정 안내 주소예요(유아교육기관 안내문 2곳에서 같은 주소를 확인). 주소가 바뀌었다면 교육센터 첫 화면에서 ‘통학버스 교육’ → 동승보호자 과정을 선택해 주세요. 운영자·운전자 과정과 헷갈리지 않게 과정명을 꼭 확인해 주세요.', main: 'https://trafficedu.koroad.or.kr/', src: [S.koroadGuide, S.rta53, S.rta31] }
    ]
  };

  /* ③ 심폐소생술 및 응급처치 교육 */
  const aid = {
    id: 'aid', title: '심폐소생술 및 응급처치 교육', icon: 'aid', bg: '#FBDCD3', accent: '#B5473A',
    lead: '유치원 교직원에게는 두 가지 법적 기준이 있어요. 두 기준은 근거·시간·인정 기관이 달라서, 한 교육이 두 기준을 함께 채우는지는 기관에 꼭 확인해야 해요.',
    standards: [
      { law: '학교보건법 제9조의2제2항', what: '유치원의 장은 매년 교직원을 대상으로 심폐소생술 등 응급처치 교육을 실시해요.', theory: '이론 2시간 — 응급상황 대처요령, 심폐소생술 등 응급처치 시 주의사항, 응급의료 관련 법령', practice: '실습 2시간 — 심폐소생술 등 응급처치', note: '여건에 따라 조정할 수 있지만 실습 2시간을 포함해 3시간 이상 실시해야 해요(시행규칙 별표 9). 강사 자격 기준도 별표 9에 있어요.', src: [S.shl, S.shlR] },
      { law: '어린이안전관리에 관한 법률 제16조·제17조, 시행령 제9조', what: '유치원 등 어린이이용시설 종사자는 매년 4시간 이상 어린이안전교육을 받아요.', theory: '이론 2시간 — 응급상황 행동요령, 주요 내·외과적 응급처치 이론(온라인 가능)', practice: '실습 2시간 이상 — 소아심폐소생술을 포함한 응급처치 실습(온라인 불가)', note: '행정안전부가 지정한 교육기관에서 받아요. 새로 업무를 맡은 종사자는 업무를 시작한 날부터 3개월 이내에 받아야 해요(시행령 제9조제2항).', src: [S.child, S.childDecree] }
    ],
    contents: ['응급상황 대처', '성인 심폐소생술', '소아 및 영아 심폐소생술', '자동심장충격기(AED) 사용법', '기도폐쇄 응급처치'],
    warn: '온라인 영상 시청만으로는 실습교육 기준(실습 2시간)을 채울 수 없어요. 실습은 강사와 함께 마네킹·AED로 직접 해야 해요.',
    types: [
      { t: '교직원 개인 교육 신청', items: [['보건안전진흥원 교육', 'bogun'], ['보건소 교육(서울시 심폐소생술 교육)', 'seoulcpr'], ['보건소 교육(공공서비스예약)', 'yeyak'], ['소방서 소방안전교육', 'fire']] },
      { t: '유치원 교직원 단체교육', items: [['보건안전진흥원 저녁반(단체교육)', 'bogun'], ['보건소 단체신청(보건소별)', 'seoulcpr']] },
      { t: '교육기관 방문교육', items: [['보건안전진흥원 2층 심폐소생술교육장', 'bogun'], ['자치구 보건소 상설교육장', 'seoulcpr']] },
      { t: '유치원 출장교육', items: [['보건안전진흥원 학교로 찾아가는 교육', 'bogun'], ['서울소방 찾아가는 응급처치교육(2026년 접수 마감)', 'firevisit']] }
    ],
    courses: [
      { id: 'bogun', name: '심폐소생술 교육(교직원)', org: '서울특별시교육청보건안전진흥원', who: '서울특별시교육청 각급학교 교직원', hours: '3시간 — 오전 09:00~12:00, 오후 14:30~17:30, 저녁 17:00 이후(단체교육)', cycle: '연중 상시 운영(학교보건법: 매년 교직원 대상)', mode: '대면 — 이론 + 실습(평가형 실습 교구, AED 실습)', fee: ASK, apply: '개인 신청(회원가입 불필요), 저녁반 단체교육, 학교로 찾아가는 교육(출강) 신청 메뉴 있음 — 출강 조건은 기관 문의', cert: '별도 이수증 없음 — 이수자 명단을 교육 10일 뒤 소속 학교에 공문으로 안내', legal: '교육청 기관이 교직원 응급처치교육으로 운영(3시간: 실습 2시간 포함 3시간 이상 기준) — 어린이안전관리법 교육 인정 여부는 공식 홈페이지 확인 필요', link: 'https://bogun.sen.go.kr/fus/MI000000000000000431/program/PRO4GB/list0010v.do', link2: { t: '출강·교육개설 신청', u: 'https://bogun.sen.go.kr/fus/MI000000000000000744/program/PRO6GB/list0010v.do' }, phone: '02-724-1415', src: [S.bogun] },
      { id: 'seoulcpr', name: '서울특별시 심폐소생술 교육(보건소 상설교육장)', org: '서울특별시 응급의료지원단 · 자치구 보건소', who: '시민(과정별 대상 확인)', hours: ASK, cycle: '보건소별 일정', mode: '대면 실습(보건소 상설교육장)', fee: ASK, apply: '개인 신청, 단체 신청(보건소별 — 예: 강남·강서·강북·은평·송파 보건소 개인/단체 신청 안내)', cert: '이수 확인 후(교육일 2~3일 뒤) Mypage에서 이수증 출력', legal: ASK + ' — 일반 시민 과정이므로 학교보건법·어린이안전관리법 인정 여부를 확인해 주세요.', link: 'https://www.seoulcpr.co.kr/Module/Reserve/Reserve.asp', link2: { t: '보건소별 교육기관 안내', u: 'http://seoulcpr.co.kr/content/content.asp?FolderName=sub01&filename=sub01_03' }, src: [S.seoulcpr, S.seoulcprHow] },
      { id: 'yeyak', name: '자치구 보건소 심폐소생술 교육(공공서비스예약)', org: '서울특별시 공공서비스예약 · 자치구 보건소', who: '서울시민(회원가입·서울시민 인증 필요), 과정별 대상 확인', hours: ASK, cycle: '보건소별 일정', mode: '대면 — 이론 후 마네킹 실습(보건소 교육장)', fee: '무료(예약 페이지에 무료로 표시된 보건소 과정 기준)', apply: '개인 예약, 단체는 보건소에 전화 문의(예: 마포구 — 교육장 16명 제한)', cert: '보건소마다 달라요(예: 영등포구보건소 수료증 발급 사례) — ' + ASK, legal: ASK + ' — 일반 시민 과정', link: 'https://yeyak.seoul.go.kr/web/main.do', search: '심폐소생술', link2: { t: '예: 마포구 심폐소생술 교육', u: S.yeyakMapo.u }, src: [S.yeyakMapo, S.yeyakStory] },
      { id: 'fire', name: '소방안전교육(심폐소생술·AED 포함)', org: '서울소방재난본부 · 25개 소방서', who: '유아부터 성인까지 시민·단체', hours: ASK + ' (예: 매월 마지막 수요일 ‘안전한 수요일’ 1~2시간)', cycle: '연중 수시', mode: '대면 — 소방서 교육장 또는 출장 소방안전교육', fee: '무료(안전한 수요일 안내 기준) — 그 밖의 과정은 ' + ASK, apply: '개인·단체 신청(예약 포털, 가까운 소방서 전화·방문)', cert: '예약 포털에 ‘소방안전교육 이수증 발급’ 메뉴가 있어요', legal: '일반 소방안전교육은 응급처치 법정교육 시간(실습 2시간 포함 3시간 이상, 또는 4시간) 기준에 맞는지 ' + ASK, link: 'https://firesafety.eseoul.go.kr/multi/', link2: { t: '소방서별 예약 문의처', u: 'https://fire.seoul.go.kr/multi/multiContact.do' }, src: [S.fireMulti, S.fireCourse] },
      { id: 'firevisit', name: '찾아가는 응급처치교육 — 법정 의무교육 대상자 과정', org: '서울소방재난본부', who: '법정 응급처치 의무교육 대상 기관·사업장(회차당 20~30명)', hours: '4시간(법정 의무교육 대상자 과정) / 2시간(AED 관리책임자 과정)', cycle: '2026년 교육 9. 28. ~ 12. 18.(기간 중 최대 3회)', mode: '출장 대면 — 간호사·응급구조사 강사의 이론·실습(심폐소생술·AED 실습)', fee: '무료(교구 일체 지원)', apply: '단체(기관) 신청 — 2026년 신청은 9. 10. ~ 9. 23. 이메일 접수로 마감', cert: ASK, legal: '‘법정 의무교육 대상자 과정’으로 안내 — 유치원 교직원 인정 범위는 ' + ASK, link: 'https://news.seoul.go.kr/safe/archives/518619', closed: '2026년 접수 마감 — 2027년 운영 여부는 공고를 확인해 주세요(문의 02-3706-1624).', src: [S.fireVisit] },
      { id: 'educare', name: '어린이이용시설 종사자 안전교육(어린이안전교육)', org: '한국영유아보육·교육진흥원(행정안전부 지정 교육기관)', who: '유치원 등 어린이이용시설 종사자', hours: '4시간 — 이론 2시간(온라인) + 실습 2시간(지역별 집합교육)', cycle: '매년(어린이안전관리법)', mode: '이론 온라인 + 대면 실습(소아심폐소생술 포함)', fee: '무료(2026년 안내 기준)', apply: '개인 신청(온라인 접수, 연중 상시)', cert: '이수증 발급(이론 2시간만 들으면 이론 이수증만 발급)', legal: '어린이안전관리법에 따른 어린이이용시설 종사자 안전교육 — 학교보건법 교직원 응급처치교육 인정 여부는 ' + ASK, link: 'https://lms.educare.or.kr', phone: '1661-5666', src: [S.educare, S.child] }
    ]
  };

  window.StaffData = { CHECKED: D, ASK, sections: [staff, bus, aid], S };
})();
