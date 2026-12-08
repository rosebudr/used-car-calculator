(function (global) {
  'use strict';

  const CATEGORIES = [
    { id: 'all', name: '전체 도구', short: '전체', desc: '일상·금융·세금·건강·생활 전반의 31가지 웹 도구' },
    { id: 'finance', name: '금융 · 투자', short: '금융·투자', desc: '대출, DSR, 예적금, 복리 은퇴, 배당, 해외주식 세금, 금리 일정' },
    { id: 'work', name: '직장 · 급여 · 노무', short: '직장·급여', desc: '연봉 실수령액, 주휴수당, 연차, 퇴직금, 실업급여, 연말정산' },
    { id: 'realestate', name: '부동산 · 세금', short: '부동산·세금', desc: '취득세·양도세·증여세, 중개수수료, 전월세 전환율' },
    { id: 'auto', name: '자동차 · 모빌리티', short: '자동차', desc: '중고차 시세·감가상각, 취등록세, 자동차세 연납, 전기차 TCO' },
    { id: 'health', name: '건강 · 라이프', short: '건강·생활', desc: '102종 공인 심리·건강 자가진단, 얼굴형별 안경 추천' },
    { id: 'nature', name: '날씨 · 자연 · 레저', short: '날씨·자연', desc: '전국 58개 항포구 물때표, 실시간 미세먼지 위성 지도' },
    { id: 'food', name: '요리 · 레시피', short: '요리·레시피', desc: '황금 레시피 계량, 식재료 궁합 백과, 라면 조합 가이드' },
    { id: 'fortune', name: '사주 · 타로', short: '사주·타로', desc: '24절기 정통 만세력 사주팔자, 78장 라이더-웨이트 타로' }
  ];

  const TOOLS = [
    // 금융 · 투자 (9)
    {
      slug: 'loan-calculator',
      name: '대출 이자 계산기',
      short: '대출 이자',
      category: 'finance',
      badge: '원리금·원금·만기일시',
      basis: '원리금균등·원금균등·만기일시 상환 산식',
      desc: '상환 방식별 월 납입금, 총 이자 부담, 거치기간 포함 회차별 상환 스케줄을 비교합니다.',
      keywords: ['대출', '이자', '주담대', '신용대출', '원리금균등', '원금균등', '만기일시', '상환표'],
      featured: true
    },
    {
      slug: 'dsr-calculator',
      name: 'DSR 대출 한도 계산기',
      short: 'DSR 한도',
      category: 'finance',
      badge: '스트레스 DSR 반영',
      basis: '1금융권 40% · 2금융권 50% 규제 기준',
      desc: '연소득과 기존 대출 원리금을 반영해 스트레스 DSR 기준 추가 대출 가능 한도를 산출합니다.',
      keywords: ['DSR', '스트레스DSR', '대출한도', '주담대', '신용대출', '연소득'],
      featured: true
    },
    {
      slug: 'deposit-savings-calculator',
      name: '예·적금 만기 수령액 비교기',
      short: '예·적금 비교',
      category: 'finance',
      badge: '단리·복리·비과세',
      basis: '일반과세 15.4% · 세금우대 1.4% · 비과세 0%',
      desc: '예치금·월 납입액·금리에 따른 단리/월복리 세전·세후 실수령액과 절세 효과를 비교합니다.',
      keywords: ['예금', '적금', '만기수령액', '이자계산기', '세후이자', '비과세', '복리']
    },
    {
      slug: 'compound-fire-calculator',
      name: '복리 수익률 & FIRE 은퇴 시뮬레이터',
      short: '복리·FIRE',
      category: 'finance',
      badge: '4% 룰 · 낙원 계산기',
      basis: '월 복리 적립 · 72의 법칙 · 인플레이션 보정',
      desc: '초기 자본과 월 적립액, 목표 수익률로 은퇴 목표 자금 도달 시점과 실질 구매력을 예측합니다.',
      keywords: ['복리', 'FIRE', '파이어족', '은퇴자금', '낙원계산기', '4%룰', '자산증식']
    },
    {
      slug: 'inflation-calculator',
      name: '인플레이션 화폐가치 계산기',
      short: '화폐가치 환산',
      category: 'finance',
      badge: '1965~현재 CPI',
      basis: '통계청·한국은행 소비자물가지수(CPI) 시계열',
      desc: '과거 특정 연도 금액의 현재 실질 가치와 미래 물가상승률에 따른 구매력 변화를 환산합니다.',
      keywords: ['인플레이션', '물가상승률', '화폐가치', 'CPI', '구매력', '실질가치']
    },
    {
      slug: 'dividend-calculator',
      name: '주식 배당금·배당수익률 계산기',
      short: '배당금 계산',
      category: 'finance',
      badge: '국내·미국 세후',
      basis: '국내 15.4% · 미국 15% · 금융소득종합과세',
      desc: '보유 수량과 주당 배당금으로 세후 월 배당 수령액과 배당 재투자 복리 성장을 계산합니다.',
      keywords: ['배당금', '배당수익률', '미국주식', '월배당', '배당세', '종합과세']
    },
    {
      slug: 'overseas-stock-tax',
      name: '해외주식 양도소득세 계산기',
      short: '해외주식 세금',
      category: 'finance',
      badge: '250만 공제·22%',
      basis: '소득세법 기본공제 250만원 · 지방소득세 포함 22%',
      desc: '미국 등 해외주식 매도 차익, 수수료, 손익통산 및 환차익을 반영한 예상 양도세를 계산합니다.',
      keywords: ['해외주식', '양도소득세', '미국주식세금', '250만원공제', '손익통산', '서학개미']
    },
    {
      slug: 'stock-water-calculator',
      name: '주식 물타기 평단가 계산기',
      short: '주식 물타기',
      category: 'finance',
      badge: '목표 평단 역산',
      basis: '가중평균 매수단가 · 목표 수익률 역산',
      desc: '추가 매수 시 변경되는 평균 매수단가와 목표 평단에 맞추기 위한 필요 수량·금액을 구합니다.',
      keywords: ['주식물타기', '평단가', '손익분기점', '추가매수', '수익률']
    },
    {
      slug: 'rate-calendar',
      name: '머니시그널 금리·경제지표 캘린더',
      short: '금리·경제 일정',
      category: 'finance',
      badge: '한은·FOMC·CPI',
      basis: '한국은행 금통위 · 미 연준 FOMC · ECB · BOJ',
      desc: '주요국 기준금리 발표일과 미국 CPI·고용지표·가상자산 정책 일정을 D-Day로 추적합니다.',
      keywords: ['기준금리', '금통위', 'FOMC', 'CPI', '경제지표', '실업률', '비트코인ETF']
    },

    // 직장 · 급여 · 노무 (6)
    {
      slug: 'salary-calculator',
      name: '연봉 실수령액 계산기',
      short: '연봉 실수령액',
      category: 'work',
      badge: '4대보험·세금 반영',
      basis: '국민연금·건강보험·고용보험·근로소득 간이세액표',
      desc: '비과세 식대와 부양가족 수를 반영한 월 예상 실수령액과 4대보험 공제 내역을 계산합니다.',
      keywords: ['연봉', '실수령액', '월급', '4대보험', '근로소득세', '비과세식대', '조견표'],
      featured: true
    },
    {
      slug: 'wage-calculator',
      name: '주휴수당·알바 급여 계산기',
      short: '주휴·알바 급여',
      category: 'work',
      badge: '최저시급 10,320원',
      basis: '근로기준법 제55·56조 · 주 15시간 이상 주휴수당',
      desc: '시급·근무시간·5인 이상 여부·야간/연장/휴일 가산과 3.3% 또는 4대보험 공제를 계산합니다.',
      keywords: ['주휴수당', '알바급여', '최저시급', '야간수당', '연장수당', '3.3%']
    },
    {
      slug: 'annual-leave-calculator',
      name: '연차 발생일수 & 연차수당 계산기',
      short: '연차·수당 계산',
      category: 'work',
      badge: '입사일 vs 회계연도',
      basis: '근로기준법 제60조 연차유급휴가 산정 기준',
      desc: '입사일 기준과 회계연도 기준 발생 연차를 비교하고 미사용 연차수당 예상액을 계산합니다.',
      keywords: ['연차', '연차수당', '입사일기준', '회계연도', '미사용연차', '퇴직정산']
    },
    {
      slug: 'severance-pay-tax',
      name: '퇴직금 & 퇴직소득세 계산기',
      short: '퇴직금 계산',
      category: 'work',
      badge: '3개월 평균임금',
      basis: '근로자퇴직급여 보장법 · 근속연수공제·환산급여',
      desc: '최근 3개월 급여, 상여금, 연차수당을 반영한 세전 퇴직금과 IRP 절세 후 실수령액을 산출합니다.',
      keywords: ['퇴직금', '퇴직소득세', '평균임금', 'IRP', '근속연수', '실수령액']
    },
    {
      slug: 'unemployment-calculator',
      name: '실업급여 모의계산기',
      short: '실업급여 계산',
      category: 'work',
      badge: '상한액·소정급여일수',
      basis: '고용보험법 연령 및 피보험기간별 지급일수 기준',
      desc: '퇴사 전 급여와 나이, 고용보험 가입기간을 기준으로 1일 구직급여와 총 수급액을 산출합니다.',
      keywords: ['실업급여', '구직급여', '고용보험', '지급일수', '모의계산']
    },
    {
      slug: 'year-end-settlement',
      name: '직장인 연말정산 절세 계산기',
      short: '연말정산 계산',
      category: 'work',
      badge: '환급·추가납부 진단',
      basis: '소득세법 인적·신용카드·연금저축·월세 세액공제',
      desc: '총급여, 기납부세액, 카드 소비 비율, 연금·의료비·월세 공제를 입력해 환급액을 시뮬레이션합니다.',
      keywords: ['연말정산', '13월의월급', '세액공제', '소득공제', '연금저축', '월세공제'],
      featured: true
    },

    // 부동산 · 세금 (3)
    {
      slug: 'real-estate-tax',
      name: '부동산 취득세·양도세·증여세 계산기',
      short: '부동산 세금',
      category: 'realestate',
      badge: '취득·양도·증여',
      basis: '지방세법·소득세법 주택 수 및 보유기간 기준',
      desc: '주택 수와 조정지역 여부에 따른 취득세, 장기보유특별공제 반영 양도세, 증여세를 계산합니다.',
      keywords: ['취득세', '양도소득세', '증여세', '부동산세금', '일시적2주택', '혼인출산공제'],
      featured: true
    },
    {
      slug: 'real-estate-calculator',
      name: '부동산 중개수수료(복비) 계산기',
      short: '중개수수료(복비)',
      category: 'realestate',
      badge: '매매·전세·월세',
      basis: '공인중개사법 시행규칙 구간별 법정 상한요율',
      desc: '주택·오피스텔·상가 매매/전세/월세 거래금액과 부가세 포함 최대 중개보수를 계산합니다.',
      keywords: ['중개수수료', '복비', '법정요율', '매매', '전세', '월세', '부가세']
    },
    {
      slug: 'rent-conversion-calculator',
      name: '전월세 전환율 계산기',
      short: '전월세 전환율',
      category: 'realestate',
      badge: '보증금·월세 비교',
      basis: '주택임대차보호법 법정 상한(기준금리+2%)',
      desc: '보증금 증감에 따른 적정 월세와 대출이자 대비 전세·월세 거주 유불리를 비교합니다.',
      keywords: ['전월세전환율', '보증금', '월세', '전세', '임대차보호법']
    },

    // 자동차 · 모빌리티 (4)
    {
      slug: 'used-car-calculator',
      name: '중고차 시세 감가상각 & 취등록세 계산기',
      short: '중고차 시세·세금',
      category: 'auto',
      badge: '딜러 매입가·시가표준액',
      basis: '행정안전부 시가표준액 잔가율 · 지방세법 취득세',
      desc: '국산·수입 세부 세대 모델별 딜러 매입가·소매 시세와 법정 취등록세·공채 비용을 계산합니다.',
      keywords: ['중고차', '감가상각', '시가표준액', '취등록세', '딜러매입가', '공채할인'],
      featured: true
    },
    {
      slug: 'car-tax-calculator',
      name: '자동차 취등록세 & 할부 이자 계산기',
      short: '차량 취등록세·할부',
      category: 'auto',
      badge: '신차·경차·친환경차',
      basis: '승용 7% · 경차 4%(75만 감면) · 전기차 140만 감면',
      desc: '신차·중고차 취득세 및 채권 할인 비용과 오토론 할부 원금·월 납입 스케줄을 함께 산출합니다.',
      keywords: ['자동차취등록세', '할부계산기', '오토론', '경차감면', '친환경차']
    },
    {
      slug: 'auto-tax-calculator',
      name: '자동차세 연납 할인 계산기',
      short: '자동차세 연납',
      category: 'auto',
      badge: '차령 경감 최대 50%',
      basis: '배기량별 cc당 세액 · 3년차부터 연 5% 경감',
      desc: '배기량과 최초 등록연도를 바탕으로 연간 자동차세 및 1·3·6·9월 연납 시 할인 세액을 계산합니다.',
      keywords: ['자동차세', '연납할인', '차령경감', '위택스', '배기량']
    },
    {
      slug: 'ev-calculator',
      name: '전기차·하이브리드 vs 내연기관 유지비 비교',
      short: '전기차 유지비',
      category: 'auto',
      badge: '10년 TCO 손익분기',
      basis: '실구매가·보조금·충전/유류비·자동차세 10개년 비교',
      desc: '연간 주행거리와 충전/주유 단가를 반영해 친환경차와 내연기관 차량의 총소유비용을 비교합니다.',
      keywords: ['전기차', '하이브리드', '유지비', '손익분기점', 'TCO', '보조금']
    },

    // 건강 · 라이프 (2)
    {
      slug: 'mediself',
      name: '메디셀프 102종 심리·건강 자가진단',
      short: '심리·건강 자가진단',
      category: 'health',
      badge: '102가지 공인 척도',
      basis: '보건복지부·WHO 공인 자가진단 문항 및 채점 기준',
      desc: '우울(PHQ-9), 불안(GAD-7), 성인 ADHD, 수면, 번아웃, 신체 건강 등 102가지 척도를 자가 점검합니다.',
      keywords: ['자가진단', '심리검사', '우울증', 'PHQ-9', 'ADHD', '번아웃', '수면장애']
    },
    {
      slug: 'glasses-recommend',
      name: '글래스핏 얼굴형별 안경·선글라스 추천',
      short: '안경·선글라스 추천',
      category: 'health',
      badge: '얼굴형 비율 분석',
      basis: '얼굴형·이목구비 비율 기반 프레임 매칭 가이드',
      desc: '얼굴형, 피부 톤, 도수·착용 목적에 맞는 안경테 형태와 브릿지·렌즈 사이즈 기준을 안내합니다.',
      keywords: ['안경추천', '선글라스', '얼굴형', '안경테', '글래스핏']
    },

    // 날씨 · 자연 · 레저 (2)
    {
      slug: 'tide-table',
      name: '바다나비 전국 물때표 & 실시간 바다 날씨',
      short: '전국 물때표',
      category: 'nature',
      badge: '58개 항포구·해루질',
      basis: '음력 물때(7·8물 체계) · 만조/간조 · 해루질 골든타임',
      desc: '서해·남해·동해·제주 58개 주요 항포구의 일별/주간/월간 만조·간조 시각과 물때표를 조회합니다.',
      keywords: ['물때표', '만조', '간조', '해루질', '바다날씨', '낚시', '바다나비'],
      featured: true
    },
    {
      slug: 'dust-map',
      name: '에어나비 전국 미세먼지 지도 & 예보',
      short: '미세먼지 지도',
      category: 'nature',
      badge: 'PM10·PM2.5 현황',
      basis: '전국 권역별 대기질 등급 · 초미세먼지 가이드',
      desc: '전국 주요 시·도별 미세먼지·초미세먼지 대기질 현황과 야외활동 등급 가이드를 한눈에 봅니다.',
      keywords: ['미세먼지', '초미세먼지', '대기질', '에어코리아', '날씨', '에어나비']
    },

    // 요리 · 레시피 (3)
    {
      slug: 'recipe',
      name: '레시피노트 국민 황금 레시피 백과',
      short: '황금 레시피',
      category: 'food',
      badge: '정량 계량·인분 변환',
      basis: '인분별 재료 계량 자동 환산 · 조리 단계 타이머',
      desc: '한식·집밥·안주 인기 메뉴의 실패 없는 계량 비율과 인분 수 맞춤 재료 목록을 제공합니다.',
      keywords: ['레시피', '황금레시피', '요리', '집밥', '계량', '레시피노트']
    },
    {
      slug: 'food-chemi',
      name: '푸드케미 식재료 음식 궁합 백과',
      short: '음식 궁합 백과',
      category: 'food',
      badge: '찰떡궁합·상극 주의',
      basis: '영양소 흡수 시너지 및 상극 식재료 조합 정리',
      desc: '식재료를 선택하면 영양 흡수율을 높이는 궁합 음식과 함께 피해야 할 상극 조합을 알려줍니다.',
      keywords: ['음식궁합', '식재료', '영양궁합', '상극음식', '푸드케미']
    },
    {
      slug: 'buldak-recipe',
      name: '불닭레시피랩 라면 꿀조합 백과',
      short: '라면 꿀조합',
      category: 'food',
      badge: '커스텀 라면 레시피',
      basis: '불닭·짜파게티·신라면 등 변형 레시피 모음',
      desc: '맵기 조절, 치즈·크림 조합 등 인기 라면 꿀조합 레시피와 재료 비율, 조리 팁을 정리했습니다.',
      keywords: ['불닭볶음면', '라면꿀조합', '짜파게티', '신라면', '모디슈머']
    },

    // 운세 · 사주 · 타로 (2)
    {
      slug: 'saju',
      name: '천명사주 정통 만세력 & 사주팔자',
      short: '정통 사주·만세력',
      category: 'fortune',
      badge: '24절기 · 60갑자',
      basis: '24절기 천문 기준 · 십성·십이운성·오행 균형',
      desc: '생년월일시로 사주팔자 4주 8자, 일주론, 오행 분포, 신살 및 세운 풀이를 확인합니다.',
      keywords: ['사주', '만세력', '사주팔자', '일주론', '오행', '운세', '천명사주']
    },
    {
      slug: 'tarot',
      name: '타로스텔라 정통 78장 타로점',
      short: '무료 타로점',
      category: 'fortune',
      badge: '원카드 · 3카드 스프레드',
      basis: '라이더-웨이트 정/역방향 상징 해석 및 카드 도감',
      desc: '오늘의 운세, 연애·재회, 금전, 진로 고민에 맞춘 카드 뽑기와 상세 상징 풀이를 제공합니다.',
      keywords: ['타로', '무료타로', '오늘의운세', '연애타로', '3카드', '타로스텔라']
    }
  ];

  global.YOURTOOLS_CATALOG = {
    siteName: 'YourTools',
    siteDomain: 'https://yourtools.co.kr',
    email: 'aringding@naver.com',
    categories: CATEGORIES,
    tools: TOOLS
  };
})(window);
