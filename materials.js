/* 안전이음 · 안전교육 자료 데이터 (검증 자료만 등록)
   - 모든 자료는 2026-12-13 웹 검색 결과에서 제목·주소·제작기관을 대조해 확인했습니다.
     check: 'page' = 페이지를 직접 열어 확인, 'search' = 검색 결과의 제목·주소로 확인
   - acts: 자료 내용이 교육활동 주제와 일치하는 활동 ID
     areaActs: 같은 영역 자료이나 세부 주제 포함 여부는 확인하지 못한 활동 ID('관련 자료 확인 필요'로 표시)
   - area: 편성 영역 키(life traffic violence drug cyber disaster job aid)
   - type: 동영상 | 활동지 | 그림자료 | 교사용 자료
   - 외부 영상은 이 플랫폼의 보안 정책상 삽입 재생이 허용되지 않아 모두 새 창에서 원본을 엽니다. */
(function (root) {
'use strict';
const CHECKED = '2026-12-13';
const SS24_KIDS_2023 = 'https://www.sungshin.ac.kr/bbs/safety/4430/118999/artclView.do';
const M = (id, area, topic, type, age, title, org, url, intro, acts, areaActs, check, terms) =>
  ({ id, area, topic, type, age, title, org, url, intro, acts: acts || [], areaActs: areaActs || [], checked: CHECKED, check: check || 'search', terms: terms || '' });

const MATERIALS = [
  /* ---------- 생활안전 ---------- */
  M('MAT-LIFE-01','life','현장체험학습 안전','동영상','유치원','[유치원] 안전한 현장체험학습','교육부·시도교육청·학교안전공제중앙회',
    'https://www.youtube.com/watch?v=O_GTz6bOhYo','교육부와 학교안전공제중앙회가 개발한 유치원 안전교육 콘텐츠로, 현장체험학습 때 지킬 안전 약속을 다룹니다.',['LIFE-05']),
  M('MAT-LIFE-02','life','물놀이 안전','동영상','유아','[안전애니] 안전하게 물놀이 해요','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?playlistManagementIdx=&idx=1554&searchCategory=','어른과 함께 물놀이하기, 구명조끼, 준비운동, 쉬는 시간 지키기를 애니메이션으로 알려 줍니다.',['LIFE-07','LIFE-08']),
  M('MAT-LIFE-03','life','놀이터 안전','동영상','어린이','[위기탈출 하우투] 신나는 놀이터, 안전하게 100배 즐기기!','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?playlistManagementIdx=&bidx=1726&searchCategory=','놀이터에서 자주 일어나는 추락·충돌·넘어짐 사고와 놀이기구 이용 주의사항을 다룹니다.',['LIFE-03']),
  M('MAT-LIFE-04','life','유괴 예방','동영상','어린이(초등 포함)','도티와 함께하는 안전 생방송, 어린이 유괴 예방 및 대처법(feat.경찰청)','행정안전부 안전한TV·경찰청',
    'https://www.safetv.go.kr/GenCMS/gencms/cmsMng.do?sub_num=244&pageNo=1&BBS_STATE=view&gcode=CG0000016&mcode=337&BOARD_IDX=2261','낯선 사람이 접근할 때의 대처법과 보호자에게 행선지를 알리는 약속을 경찰관과 함께 알아봅니다.',['LIFE-09','LIFE-04']),
  M('MAT-LIFE-05','life','실종·유괴 예방','그림자료','유아','(안전교육) 실종유괴예방교육 PPT자료','i-누리 교사 포털(교사 공유 자료)',
    'https://i-nuri.go.kr/teacher/module/community/view.do?menu_idx=13&manage_idx=1&blog_idx=1032','실종·유괴 상황과 대처 방법을 퀴즈 PPT로 이야기 나누고 미아방지팔찌 만들기를 함께 안내합니다.',['LIFE-04'],[], 'search','교사가 공유한 자료입니다. 활용 전 내용을 확인해 주세요.'),
  M('MAT-LIFE-06','life','실종·유괴 예방','교사용 자료','보호자·교사','실종유괴 예방 국민행동요령','행정안전부 국민안전24',
    'https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=prvtMissPersons&actsHeaderTitle=%EC%8B%A4%EC%A2%85%EC%9C%A0%EA%B4%B4%EC%98%88%EB%B0%A9&menuSn=4','실종아동 예방용품 활용, 아동안전 지킴이집 알려 주기 등 보호자·교사용 행동요령입니다.',['LIFE-04','LIFE-09']),
  M('MAT-LIFE-07','life','야외활동 안전','동영상','어린이','(안전애니) 안전하게 캠핑해요','행정안전부 안전문화교육과(2022)',
    'https://kasem.safekorea.go.kr/ptlCont.do?url=eduDataDtlTtSchVdo&pgParam=V000000622%2F%EC%BA%A0%ED%95%91','야외에서 어른 말씀을 따르며 안전하게 활동하는 방법을 알려 주는 애니메이션입니다.',['LIFE-10'],[], 'page'),
  M('MAT-LIFE-08','life','야외활동 안전','동영상','전 연령','벌집을 발견했다면 119에 신고하세요!ㅣ안전한TV 긴급구조','행정안전부 안전한TV',
    'https://kasem.safekorea.go.kr/ptlCont.do?url=eduDataDtlTtSchVdo&pgParam=V000000854%2F','벌집을 건드리지 말고 119에 신고하라는 야외활동 안전수칙을 다룹니다.',['LIFE-10'],[], 'page'),
  M('MAT-LIFE-09','life','물놀이 안전','동영상','보호자·교사','어린이와 안전하게 물놀이 하기','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?playlistManagementIdx=&idx=1296&searchCategory=','어린이 물놀이 안전수칙과 실내·야외 물놀이 장소별 주의사항을 안내합니다.',['LIFE-07']),
  M('MAT-LIFE-11','life','도구 안전','동영상','유치원','[유치원] 안전하게 가위 사용 방법','교육부·시도교육청·학교안전공제중앙회',
    'https://www.youtube.com/shorts/2ji0GYiFkkU','유치원 안전교육 쇼츠 자료로, 가위 같은 생활용품을 안전하게 사용하는 방법을 보여 줍니다.',['LIFE-02']),
  M('MAT-LIFE-12','life','겨울철 생활안전','동영상','학생','겨울철 필수 안전교육(빙판길 낙상, 핫팩 저온화상, 동상)ㅣ12월 1주 주간 학교안전 통신문','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=1101&playlistManagementIdx=32&menuLevel=1&menuNo=9','빙판길 낙상, 핫팩·전기장판 저온화상, 동상의 원인과 예방·대처법을 소방관과 함께 알아봅니다. 학생 대상이므로 교사가 골라 활용해 주세요.',['LIFE-11','TRAF-10','DISA-06']),
  M('MAT-LIFE-10','life','7대 표준안 전 영역','교사용 자료','유치원','[유치원] 학교안전교육 7대 표준안 교육 자료집(2024)','교육부·학교안전공제중앙회',
    'https://www.schoolsafe24.or.kr/front/bbs/BBSMSTR_000000006018/bbsView.do?menuSn=214&upperMenuSn=151&bbscttNo=408','2024년 보완한 유치원용 7대 표준안 교육 자료집(PDF)입니다. 영역별 지도 내용을 확인할 수 있습니다.',
    [],['LIFE-01','LIFE-02','LIFE-06','LIFE-11','LIFE-12','LIFE-13','LIFE-14']),

  /* ---------- 교통안전 ---------- */
  M('MAT-TRAF-01','traffic','버스 이용 안전','동영상','유치원','[유치원] (일반) 현장체험학습 시 안전하게 버스 이용하기','학교안전공제중앙회(2024)',
    'https://www.schoolsafe24.or.kr/front/rpstr/selectRpstrInfo.do?menuSn=185&upperMenuSn=148&rpstrPstSn=3135','누리과정 ‘교통안전 규칙을 지킨다’와 연계한 유치원용 버스 이용 안전 콘텐츠입니다.',['TRAF-01','TRAF-07']),
  M('MAT-TRAF-02','traffic','보행 안전','동영상','보호자·교사','영유아와 안전하게 보행하는 방법','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=1303&menuLevel=&menuNo=&playlistManagementIdx=&searchCategory=7','신호등 뒤로 한 발짝 물러나 기다리기, 좌우 살피고 건너기 등 영유아 보행 지도 방법을 다룹니다.',['TRAF-02','TRAF-03']),
  M('MAT-TRAF-03','traffic','보행 안전','동영상','어린이','어린이 보행안전','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=520&playlistManagementIdx=43&menuLevel=1&menuNo=9','보호자 손잡고 걷기, 차가 멈췄는지 확인 후 손들고 건너기, 밤에 밝은 옷 입기, 카시트 이용을 다룹니다.',['TRAF-02','TRAF-06','TRAF-09','TRAF-11']),
  M('MAT-TRAF-04','traffic','자전거·킥보드','동영상','유아','(안전애니) 자전거, 킥보드 안전하게 타요','행정안전부 국민안전교육플랫폼',
    'https://kasem.safekorea.go.kr/ptlCont.do?url=eduDataDtl&pgParam=208001%2FlfeCclAll%2CI%2CC%2CJ%2CY%2CA%2CS%2F%2F%2F%2Fvdo%2F901000%2F%2F%2FV000000625%2Fundefined%2FVDO%2FeduDataMoreList%2Fttl%2F1%2FINQ_CNT','헬멧 바르게 쓰기, 보호장구 착용, 브레이크 확인, 경주하지 않기를 애니메이션으로 알려 줍니다.',['TRAF-05']),
  M('MAT-TRAF-05','traffic','횡단보도 건너기','동영상','어린이','교통경찰관과 함께 하는 어린이 교통안전교육 [기초] 1. 횡단보도 안전하게 건너기','서울지방경찰청',
    'https://www.youtube.com/watch?v=FQnnCitEpes','교통경찰관이 어린이에게 횡단보도를 안전하게 건너는 방법을 알려 줍니다.',['TRAF-03']),
  M('MAT-TRAF-06','traffic','횡단보도 건너기','동영상','어린이','안전하게 길 건너기(수어)','국민안전교육플랫폼 게시',
    'https://kasem.safekorea.go.kr/ptlCont.do?url=eduDataDtlTtSchVdo&pgParam=V000001111%2F','인도·차도·횡단보도의 뜻, 초록불에 건너기, 자전거에서 내려 건너기를 수어와 함께 알려 줍니다.',['TRAF-03']),
  M('MAT-TRAF-07','traffic','보행 안전','동영상','어린이','어린이 교통안전 수칙을 지켜라 (Short ver.)','행정안전부',
    'https://mois.go.kr/video/bbs/type019/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000255&nttId=121639&searchCode1=','단지 안에서 뛰지 않기, 좌우 살피기, 한 발 뒤에서 신호 기다리기, 손들고 건너기를 짧게 정리합니다.',['TRAF-08','TRAF-02']),
  M('MAT-TRAF-08','traffic','교통안전 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_교통안전) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 교통안전 분철본(한글 파일)입니다.',[],['TRAF-04','TRAF-10']),

  /* ---------- 폭력예방 및 신변보호 ---------- */
  M('MAT-VIOL-01','violence','성폭력 예방(교사·보호자)','교사용 자료','보호자·교사','www.요즘육아 (유아 보호자 대상 성폭력 예방교육)','여성가족부·한국양성평등교육진흥원(2022)',
    'https://shp.mogef.go.kr/shp/front/usr/search/selectEduContentsDetail.do?menuNo=81063000&conId=859','유아 대상 성폭력을 예방하기 위한 양육자·교사의 역할을 알려 주는 영상입니다.',['VIOL-02','VIOL-03','VIOL-06']),
  M('MAT-VIOL-02','violence','성폭력 예방(교사)','교사용 자료','교사','유치원 및 어린이집 관리자 대상 성폭력 예방교육','여성가족부(2018)·한국양성평등교육진흥원',
    'https://shp.mogef.go.kr/shp/front/usr/search/selectEduContentsDetail.do?menuNo=81063000&conId=675','아동성폭력 예방교육의 방향과 인지 시 관리자의 행동을 다룬 교직원 연수 영상입니다.',[],['VIOL-02','VIOL-03','VIOL-06']),
  M('MAT-VIOL-03','violence','아동학대 예방','동영상','유아','아동학대 예방 교육X다니유치원 (1편)','다니유치원(서울특별시교육청 서울학교안전 게시)',
    'https://www.youtube.com/watch?v=XXsKa7fndhE','“부모님이 갑자기 화를 내시면 어떻게 해야 해?” 같은 고민을 편지로 읽으며 존중받아야 할 나를 이야기합니다.',['VIOL-04']),
  M('MAT-VIOL-04','violence','도움 요청','동영상','유아','도움이 필요해요 112','다니유치원·보건복지부 아동학대 예방 캠페인',
    'https://www.youtube.com/watch?v=goEz5Xaqk0U','도움이 필요할 때 112에 알리는 방법을 다룬 아동학대 예방 캠페인 영상입니다.',['VIOL-04','VIOL-08']),
  M('MAT-VIOL-05','violence','아동학대 예방','동영상','아동','유라와 함께하는 아동학대예방 교육 영상(아동용)','국가아동권리보장원 상영관 수록',
    'https://www.youtube.com/watch?v=koKK53oDXvs','아동이 스스로 권리 주체임을 알고 아동학대를 예방하도록 돕는 아동용 영상입니다.',['VIOL-08','VIOL-04']),
  M('MAT-VIOL-07','violence','또래 관계·학교폭력 예방','동영상','유치원·초등 저학년','[인형극] 소중한 친구 - 학교폭력예방교육 인형극 1-1','방배유스센터',
    'https://www.youtube.com/watch?v=JHw9MYIWVdU','유치원생과 초등 저학년을 대상으로 학교폭력 예방을 알기 쉽게 각색한 교육 인형극입니다.',['VIOL-01','VIOL-05']),
  M('MAT-VIOL-06','violence','폭력예방 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_폭력 예방 및 신변보호) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 폭력 예방 및 신변보호 분철본(한글 파일)입니다.',[],['VIOL-01','VIOL-05','VIOL-07','VIOL-09']),

  /* ---------- 약물 중독 예방 ---------- */
  M('MAT-DRUG-01','drug','약물 오남용 예방','교사용 자료','유치원','[교사용 지도서] 약물 오남용 및 마약류 예방교육 지도서(유치원)','교육부·17개 시도교육청·한국교육환경보호원(2026)',
    'https://www.schoolhealth.kr/web/search/selectTotalSearchList.do?bbsTyCode=BBST01&bbsId=&lstnum1=4661&pageIndex=1&sortOrder=&pageUnit=10&searchWrd=%EB%A7%88%EC%95%BD%EB%A5%98','알코올·니코틴·고카페인의 유해성과 의약품 안전 복용법을 담은 유치원 지도서와 활용 자료(동영상·PPT)입니다. 학생건강정보센터 자료 목록에서 내려받습니다.',['DRUG-01','DRUG-03','DRUG-04','DRUG-05','DRUG-06']),
  M('MAT-DRUG-02','drug','약의 바른 사용','동영상','유치원','[약물 및 사이버 중독 예방 교육] 장박사의 위험한 약','충청남도교육청유아교육원 북부체험교육원',
    'https://www.youtube.com/watch?v=Jg0F1XkE1J8','약물 오남용이 무엇인지, 약을 올바르게 먹는 방법을 알아보는 유치원 안전교육 영상입니다.',['DRUG-01']),
  M('MAT-DRUG-03','drug','카페인','동영상','초등학생','(초등학생용) 약물 오·남용 예방 교육 동영상 : 카페인편','교육부·한국교육환경보호원',
    'https://www.youtube.com/watch?v=98ePy-6gGfc','카페인 음료를 주제로 한 약물 오·남용 예방 영상입니다. 초등용이므로 유아에게는 교사가 골라 활용해 주세요.',['DRUG-06']),
  M('MAT-DRUG-04','drug','약물 오남용','동영상','초등학생','(초등학생용) 약물 오·남용 예방 교육 동영상 : 약물 오·남용편','교육부·한국교육환경보호원',
    'https://m.youtube.com/watch?v=AQmJBt1N1d4','약물 오·남용의 위험을 다룬 초등용 영상입니다. 유아에게는 교사가 골라 활용해 주세요.',['DRUG-05']),
  M('MAT-DRUG-06','drug','약물복용 안전수칙','교사용 자료','보호자·교사','약물복용 안전수칙','식품의약품안전처 의약품통합정보시스템',
    'https://nedrug.mfds.go.kr/cntnts/127','어린이가 혼자 약을 먹지 않게 하기, 약을 사탕이라고 하지 않기, 약은 손이 닿지 않는 곳에 보관하기 등 어린이 약 복용 안전수칙입니다.',['DRUG-01'],['DRUG-05']),
  M('MAT-DRUG-05','drug','마약류 예방','그림자료','유아·초등','마법의 약이라고요?(유아·초등용 예방교육 동화)','식품의약품안전처',
    'https://schoolhealth.kr/web/search/selectTotalSearchList.do?bbsTyCode=BBST01&bbsId=02&lstnum1=4409&pageIndex=5&sortOrder=&pageUnit=10&searchWrd=&dataGbn1=0107','유아·초등용 마약류 예방교육 동화입니다. 학생건강정보센터 자료 목록에서 확인합니다.',[],['DRUG-01','DRUG-05']),

  /* ---------- 사이버 중독 예방 ---------- */
  M('MAT-CYBR-01','cyber','스마트폰 바른 사용','동영상','유아(만 2~6세)','유아 대상 스마트폰 과의존 예방 콘텐츠(2022)','한국지능정보사회진흥원 스마트쉼센터',
    'https://www.iapc.or.kr/mediaView.do?idx=28&article_id=ICCART_0000000113032&type=A1','스마트폰 바르게 쓰기, 대체 놀이, 바른 자세와 건강 체조 애니메이션과 지도안·활동지가 함께 있습니다.',['CYBR-01','CYBR-04','CYBR-06'],[], 'search','한국지능정보사회진흥원 승인 없이 재배포·상업적 이용 불가. 활용 시 출처(스마트쉼센터) 표기.'),
  M('MAT-CYBR-02','cyber','게임 사용시간 조절','동영상','영유아','영유아 인터넷·스마트폰 과의존 예방교육 콘텐츠(2025)','한국지능정보사회진흥원 스마트쉼센터',
    'https://www.iapc.or.kr/mediaView.do?idx=28&article_id=ICCART_0000000113131','스마트폰 게임 사용시간 조절 방법과 과의존 예방 실천 방안을 다룬 2차시 영상과 지도안·활동지입니다.',['CYBR-02','CYBR-05'],[], 'search','영상 무단 전재·재배포 금지. 활용 시 출처 표기.'),
  M('MAT-CYBR-03','cyber','스마트폰 바른 사용','동영상','유아','유아 스마트폰 과의존 예방교육 온라인 콘텐츠(2020) 삐약삐약 병아리 유치원','한국지능정보사회진흥원 스마트쉼센터',
    'https://www.iapc.or.kr/mediaView.do?idx=28&article_id=ICCART_0000000113016&type=A1','병아리 유치원 친구들이 스마트폰의 좋은 점과 나쁜 점을 이야기하고 바른 사용 약속을 정하는 애니메이션입니다.',['CYBR-01','CYBR-04'],[], 'search','영상 무단 전재·재배포 금지.'),
  M('MAT-CYBR-04','cyber','과의존 이해','동영상','영유아','[영유아(어린이집)] 1차시 - 스마트폰 과의존 예방 : 스마트폰 간단한 기능들 이해','한국지능정보사회진흥원 스마트쉼센터',
    'https://www.youtube.com/watch?v=rOkcYFoxeag','스마트폰의 간단한 기능과 과의존의 개념·위험성을 영유아 눈높이로 설명합니다.',['CYBR-01']),
  M('MAT-CYBR-06','cyber','온라인에서 나를 지키는 습관','교사용 자료','유아','유아 인터넷윤리 교육 교사용 지도서','방송미디어통신위원회·한국지능정보사회진흥원(2021)',
    'https://xn--2z1b40gs9nlqcf0n.kr/front/archive/archiveDetail.do?searchArchiveId=ARC000000000708','온라인 미디어 경험 돌아보기, 디지털 과의존 문제 알기, 온라인에서 나를 지키는 습관 기르기를 다룬 유아용 교사 지도서입니다.',['CYBR-03','CYBR-01'],[], 'search','비영리·교육 목적 자유 이용, 출처(방송미디어통신위원회·한국지능정보사회진흥원, 디지털윤리 홈페이지) 표기.'),
  M('MAT-CYBR-05','cyber','약물·사이버 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_약물 및 사이버 과의존 예방) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 약물 및 사이버 과의존 예방 분철본(한글 파일)입니다.',[],['CYBR-03','DRUG-02']),

  /* ---------- 재난안전 ---------- */
  M('MAT-DISA-01','disaster','화재 대피','동영상','유치원','[어린이행동요령] 화재 발생 시 따라 해야 하는 어린이 화재 대응수칙!','행정안전부(2025)',
    'https://www.schoolsafe24.or.kr/front/rpstr/selectRpstrInfo.do?menuSn=185&upperMenuSn=148&rpstrPstSn=4887','어린이가 혼자 있을 때 불이 나면 대피하는 방법과 안전하게 기다리는 방법을 알려 주는 영상 3종(원본·요약본)입니다.',['DISA-01','DISA-05']),
  M('MAT-DISA-02','disaster','지진 대피','동영상','영유아·보호자','지진 발생 시 행동요령(영유아와 보호자용)','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=2191&playlistManagementIdx=&menuLevel=2&menuNo=12','집 안에서 지진이 났을 때 몸을 보호하고 대피하는 요령을 영유아와 보호자 눈높이로 알려 줍니다.',['DISA-02']),
  M('MAT-DISA-03','disaster','화재 대피','동영상','보호자·교사','영유아와 안전하게 화재 대피하기','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=1273&searchCategory=6&menuLevel=2&menuNo=9','대피 경로 정하기, 대피 연습 등 영유아와 함께하는 화재 대피 계획과 주의사항을 다룹니다.',['DISA-01','DISA-05']),
  M('MAT-DISA-04','disaster','지진 대피','동영상','전 연령','[안전수칙] 지진! 흔들리는 순간, 이 동작만 기억하세요','행정안전부 국립재난안전연구원',
    'https://www.safetv.go.kr/base/video/view?idx=2990&playlistManagementIdx=&menuLevel=1&menuNo=9','흔들릴 때 머리와 몸을 보호하는 지진 행동요령을 따라 하기 쉽게 보여 줍니다.',['DISA-02']),
  M('MAT-DISA-05','disaster','지진 대피 놀이','활동지','유아','365일, 안전약속 꼭꼭! 재난극복 척척! 재난안전 체험형 안전교육(유아용) 교수·학습자료','경기도교육청',
    'https://www.goe.go.kr/resource/old/BBSMSTR_000000030062/BBS_201503031238585955.pdf','“흔들흔들 지진이다!” 신체게임, 땅이 흔들려요 실험 등 유아용 재난안전 활동 자료(PDF)입니다.',['DISA-02']),
  M('MAT-DISA-06','disaster','미세먼지·태풍','동영상','어린이','어린이 재난안전교육 동영상(1부·2부)','한국화재보험협회',
    'https://www.kfpa.or.kr/?menucode=30600&tmenu=edu','화재안전, 미세먼지, 황사, 지진, 태풍에 대처하는 방법을 어린이 눈높이로 설명하고 퀴즈로 복습합니다.',['DISA-03','DISA-04']),
  M('MAT-DISA-07','disaster','화재 신고','동영상','보호자·교사','어린이 화재 신고 및 실천 방법','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?idx=1271&searchCategory=7','화재 비상벨 누르기, 대피 후 119에 신고하는 방법을 알려 줍니다.',['DISA-01','AID-01']),
  M('MAT-DISA-09','disaster','감염병 예방(손 씻기)','동영상','영유아','물과 비누로 손씻는 우리는 감염병예방 지킴이','질병관리청·GKNF 감염병예방사업단',
    'https://www.youtube.com/watch?v=03lYmbLTKTY','영유아용 감염병 예방 손 위생 교육 영상입니다.',['DISA-07']),
  M('MAT-DISA-10','disaster','감염병 예방(손 씻기)','동영상','유아·아동','[서울시] 아이쿠와 함께하는 올바른 손씻기','서울특별시·서울시 감염병관리사업지원단',
    'https://www.youtube.com/watch?v=JQieMvOpRjc','유아와 아동을 위한 올바른 손 씻기 교육 영상입니다.',['DISA-07']),
  M('MAT-DISA-11','disaster','화재 대피','교사용 자료','어린이','어린이 안전 배움터 ― 소방·안전(화재가 발생했나요?)','행정안전부',
    'https://mois.go.kr/chd/sub/a06/fire/screen.do','“불이야” 외쳐 알리기, 엘리베이터 대신 계단 이용, 낮은 자세와 코·입 막기, 밖으로 나온 뒤 다시 들어가지 않기 등 어린이 화재 대피 요령입니다.',['DISA-01','DISA-05']),
  M('MAT-DISA-12','disaster','자연재난 행동요령','교사용 자료','교사·보호자','자연재난행동요령(호우·태풍·폭염·한파·대설)','기상청 날씨누리(행정안전부 국민행동요령 요약)',
    'https://www.weather.go.kr/w/hazard/safety-guide.do','호우·태풍·폭염·한파·대설 등 자연재난별 사전 준비와 발생 시 행동요령을 정리한 공식 안내입니다.',['DISA-04','DISA-03','DISA-06']),
  M('MAT-DISA-08','disaster','재난안전 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_재난안전) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 재난안전 분철본(한글 파일)입니다.',[],['DISA-06','DISA-07']),

  /* ---------- 직업안전 ---------- */
  M('MAT-JOB-01','job','직업안전 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_직업안전) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 직업안전 분철본입니다.',[],['JOB-01','JOB-02']),
  M('MAT-JOB-02','job','직업안전 전 영역','교사용 자료','유치원','학교 안전교육 7대 표준안(유치원 직업안전)','부산광역시교육청 학교안전플러스',
    'https://home.pen.go.kr/schoolsafe/na/ntt/selectNttList.do?mi=10315&bbsId=3318','부산광역시교육청 학교안전플러스 직업안전 자료 목록에 올라 있는 유치원 직업안전 표준안입니다.',[],['JOB-01','JOB-02']),
  M('MAT-JOB-03','job','일터의 위험과 안전수칙','동영상','초등 저학년','초등학생 산업안전보건 교육용 VR 애니메이션(저학년용)_요리사','안전보건공단',
    'https://www.youtube.com/watch?v=_R13VaTZoY8','요리사 직업을 체험하며 일터의 위험요인과 안전수칙을 알아보는 영상입니다. 유아에게는 교사가 골라 활용해 주세요.',['JOB-02']),

  /* ---------- 응급처치 ---------- */
  M('MAT-AID-01','aid','코피 응급처치','동영상','유아','응급처치 삐뽀삐뽀(4) 코피 났을 때 어떻게 할까요?','경기도교육청TV',
    'https://www.youtube.com/watch?v=_S3mtXmVAes','이야기 속 상황으로 유아 수준에 맞는 코피 응급처치 방법을 알려 줍니다.',['AID-01']),
  M('MAT-AID-02','aid','119 신고','동영상','유치원','[응급처치] 도와주세요, 119','충청남도교육청유아교육원 북부체험교육원',
    'https://www.youtube.com/watch?v=J3oh2RD4nDg','응급상황에서 119에 신고하는 방법과 응급처치를 알아보는 유치원 안전교육 영상입니다.',['AID-01']),
  M('MAT-AID-03','aid','상황별 응급처치','동영상','학생','외상 응급처치법','행정안전부 안전한TV',
    'https://www.safetv.go.kr/base/video/view?playlistManagementIdx=&idx=2589&searchCategory=7&menuLevel=&menuNo=','응급상황 확인·119 신고 단계와 출혈·화상·벌 쏘임 응급처치를 다룹니다.',['AID-02','AID-01']),
  M('MAT-AID-04','aid','화상 등 응급상황 대처','교사용 자료','교직원·보호자','어린이집 응급상황 대처 교육동영상','서울특별시 보육포털서비스',
    'https://iseoul.seoul.go.kr/portal/info/boyukDataView.do?idx=2601&pageIndex=1&gubun=&tr_code=sweb','열성경련, 낙상, 화상, 기도폐쇄, 심폐소생술 등 영유아 응급상황 대처 강의 영상입니다.',['AID-02']),
  M('MAT-AID-05','aid','응급처치 전 영역','교사용 자료','유치원','[유치원] 7대 안전교육 표준안(분철본_응급처치) 2023','교육부·학교안전공제중앙회(성신여자대학교 안전 게시판 재게시)',
    SS24_KIDS_2023,'2023년 개발한 유치원 7대 표준안 응급처치 분철본입니다.',[],['AID-01','AID-02'])
];

/* 공식 자료실 및 교사 직접 검색 */
const OFFICIAL = {
  list: 'https://www.schoolsafe24.or.kr/front/rpstr/rpstrList.do?menuSn=185&upperMenuSn=148&menuSn=148&upperMenuSn=',
  book: 'https://www.schoolsafe24.or.kr/front/rpstr/selectRpstrInfo.do?menuSn=185&upperMenuSn=148&rpstrPstSn=4886',
  search: kw => 'https://www.schoolsafe24.or.kr/front/rpstr/rpstrList.do?pstNm=' + encodeURIComponent(kw) + '&menuSn=185&upperMenuSn=148'
};
const TYPES = ['동영상', '그림자료', '활동지', '교사용 자료'];

/* 교육활동 ID → 연결 자료 (영상 우선, 유아 대상 우선)
   list: 기본 자료 + 교사 등록 자료(같은 형식) */
const TYPE_RANK = { '동영상': 0, '그림자료': 1, '활동지': 2, '교사용 자료': 3 };
const kidRank = m => /유치원|유아|영유아/.test(m.age) ? 0 : 1;
const rank = (a, b) => (TYPE_RANK[a.type] - TYPE_RANK[b.type]) || (kidRank(a) - kidRank(b)) || (a.id < b.id ? -1 : 1);
function materialsFor(actId, list) {
  const L = list || MATERIALS;
  return {
    topic: L.filter(m => m.acts.includes(actId)).sort(rank),
    area: L.filter(m => !m.acts.includes(actId) && m.areaActs.includes(actId)).sort(rank)
  };
}

const Data = { MATERIALS, OFFICIAL, TYPES, CHECKED, materialsFor };
if (typeof module !== 'undefined' && module.exports) module.exports = Data;
else root.MaterialData = Data;
})(typeof window !== 'undefined' ? window : globalThis);
