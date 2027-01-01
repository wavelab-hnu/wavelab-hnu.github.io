/* =========================================================
   WAVE Lab 홈페이지 데이터
   - 논문, 구성원, 뉴스, 과제는 모두 이 파일에서 수정합니다.
   - 새 항목은 각 목록의 맨 위에 추가하세요 (최신순).
   ========================================================= */

window.LAB = {
  name: "WAVE Lab",
  fullName: "Water Analytics for Variability with Earth Observation",
  nameKo: "지능형 수자원 연구실",
  dept: "Department of Civil and Environmental Engineering",
  deptKo: "한남대학교 건설환경공학과",
  univ: "Hannam University",
  email: "jinwook213@hnu.kr",
  phone: "+82-42-629-7355",
  address: "70 Hannam-ro, Daedeok-gu, Daejeon 34430, Republic of Korea",
  addressKo: "대전광역시 대덕구 한남로 70 한남대학교 (34430)",
  scholar: "https://scholar.google.co.kr/citations?user=mrKgYBsAAAAJ&hl=en",
  orcid: "https://orcid.org/0000-0002-9339-666X",
  scopus: "https://www.scopus.com/authid/detail.uri?authorId=57201971350",
  linkedin: "https://www.linkedin.com/in/jinwook213",
  office: "Room 6, 10th Floor, College of Engineering Building",
  officeKo: "공과대학 10층 6호"
};

/* ---------------- 구성원 ----------------
   role 예시: "Ph.D. Student", "M.S. Student", "Undergraduate Researcher", "Alumni"
   photo: "assets/img/people/파일명.jpg" (없으면 이니셜 표시)
*/
window.MEMBERS = [
  // { name: "홍길동", nameEn: "Gildong Hong", role: "Undergraduate Researcher", roleKo: "학부연구생", since: "2026", program: "B.S. Student (entered 2023)", email: "", interests: "SAR flood detection", photo: "" },
  { name: "장태검", nameEn: "Taegeom Jang", role: "Undergraduate Researcher", roleKo: "학부연구생", since: "2026", program: "B.S. Student (entered 2023)", programKo: "학부생 (2023학번)", photo: "assets/img/people/taegeom-jang.webp" },
  { name: "정우영", nameEn: "Wooyoung Jung", role: "Undergraduate Researcher", roleKo: "학부연구생", since: "2026", program: "B.S. Student (entered 2023)", programKo: "학부생 (2023학번)", photo: "assets/img/people/wooyoung-jung.webp" },
];

/* ---------------- 뉴스 ---------------- */
window.NEWS = [
  { date: "2026.12", cat: "Award", text: "1st place at the Capstone Design presentation of the Department of Civil and Environmental Engineering, Hannam University — Team Sumunjang (수문장), advised by Prof. Jinwook Lee, built a <i>variable-opening permeable check dam</i> that senses the downstream water level and rotates six slats to widen the flow gap. <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-exhibit.html\" target=\"_blank\" rel=\"noopener\">Exhibit page</a> · <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-video.mp4\" target=\"_blank\" rel=\"noopener\">Video</a> · <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-award.pdf\" target=\"_blank\" rel=\"noopener\">Grand Prize certificate (ANCHOR, PDF)</a>", textKo: "한남대학교 건설환경공학과 캡스톤디자인 발표 1등 — 팀 수문장(지도교수 이진욱)이 하류 수위를 감지해 슬랫 6장을 돌려 물길의 폭을 조절하는 <i>가변개방형 투수형 사방댐</i>으로 1등을 차지했습니다. <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-exhibit.html\" target=\"_blank\" rel=\"noopener\">전시 페이지</a> · <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-video.mp4\" target=\"_blank\" rel=\"noopener\">시연 영상</a> · <a class=\"news-link\" href=\"assets/files/capstone/2026-sumunjang-award.pdf\" target=\"_blank\" rel=\"noopener\">ANCHOR 사업단 대상 상장(PDF)</a>" },
  { date: "2026.12", cat: "Paper", text: "Paper published in <i>Sustainability</i>: Hourly inflow forecasting benchmark for 13 Korean multipurpose dams — rainfall information mattered more than model complexity.", textKo: "<i>Sustainability</i> 논문 게재: Effects of target formulation, model architecture, and rainfall information on hourly inflow forecasting for sustainable reservoir operation: a benchmark for 13 Korean multipurpose dams." },
  { date: "2026.11", cat: "Patent", text: "Korean patent application filed (No. 10-2026-0233733): <i>System and method for calculating personalized meal portions and food intake ratios based on appetite patterns within a GLP-1 medication dosing cycle</i>.", textKo: "국내 특허 출원 (제10-2026-0233733호): <i>GLP-1 계열 약물의 투여 주기 내 경과 시점별 식욕 패턴에 기반한 개인 맞춤형 식사량 및 식품별 섭취 비율 산출 시스템 및 방법</i>." },
  { date: "2026", cat: "Patent", text: "Korean patent registered (No. 10-2989545): <i>System and method for distinguishing rainfall and snowfall using CCTV images</i>.", textKo: "국내 특허 등록 (제10-2989545호): <i>CCTV 영상을 이용한 강우와 강설 판별 시스템 및 방법</i>." },
  { date: "2026.06", cat: "Project", text: "New projects launched: UNESCO IHP ecohydrology demonstration-site guidelines, and core satellite image analysis technologies for disaster detection (Ministry of Education).", textKo: "신규 과제 착수: 유네스코 IHP 생태수문 시범지역 운영 지침 개발 연구, 재난 탐지를 위한 위성영상 분석 핵심기술 개발(교육부)." },
  { date: "2026.05", cat: "Award", text: "Best Paper Award at the 2026 Korea Water Resources Association Conference — <i>Flood detection using polarimetric decomposition and machine learning with ALOS-2 PolSAR</i>.", textKo: "2026 한국수자원학회 학술발표회 우수논문상 수상 — <i>Flood detection using polarimetric decomposition and machine learning with ALOS-2 PolSAR</i>." },
  { date: "2026.04", cat: "Conference", text: "Presented PolSAR-based flood detection for infrastructure risk monitoring at the Korea Institute for Structural Maintenance and Inspection conference (Busan).", textKo: "한국구조물진단유지관리공학회 학술대회(부산)에서 기반시설 위험 모니터링을 위한 PolSAR 기반 홍수 탐지 연구를 발표했습니다." },
  { date: "2026.03", cat: "Lab", text: "WAVE Lab opens at the Department of Civil and Environmental Engineering, Hannam University. Prof. Jinwook Lee joins as Assistant Professor.", textKo: "한남대학교 건설환경공학과에 WAVE Lab(지능형 수자원 연구실)이 문을 열었습니다. 이진욱 교수가 조교수로 부임했습니다." },
  { date: "2026", cat: "Paper", text: "Paper published in <i>Geoscience Frontiers</i>: Enhancing flood mapping precision through C-band PolSAR decompositions and feature-optimized deep learning.", textKo: "<i>Geoscience Frontiers</i> 논문 게재: Enhancing flood mapping precision through C-band PolSAR decompositions and feature-optimized deep learning." },
  { date: "2026", cat: "Paper", text: "Paper published in <i>Journal of Hydrology: Regional Studies</i>: Hybrid machine learning framework for hourly wastewater inflow forecasting in Oahu, Hawaii.", textKo: "<i>Journal of Hydrology: Regional Studies</i> 논문 게재: An integrated data decomposition and feature selection–based hybrid machine learning framework for enhanced hourly wastewater inflow forecasting at a wastewater treatment plant in Oahu, Hawaii." },
  { date: "2025", cat: "Paper", text: "Paper published in <i>Science of The Total Environment</i>: Observed intensification of temporally compound dry–wet transitions across East Asia.", textKo: "<i>Science of The Total Environment</i> 논문 게재: Observed intensification of temporally compound dry–wet transitions and serial combinations across East Asia." }
];

/* ---------------- 연구 과제 ---------------- */
window.PROJECTS = [
  { title: "Action and Advisory Research for Developing Operational Guidelines for UNESCO Ecohydrology Demonstration Sites in Korea", titleKo: "국내 유네스코 생태수문 시범유역 운영 가이드라인 마련을 위한 실행·자문 연구", funder: "Korean National Committee for UNESCO's Intergovernmental Hydrological Programme (IHP)", funderKo: "유네스코 정부간수문프로그램(IHP) 한국위원회", period: "2026.06 – Present", ongoing: true },
  { title: "Development of Core Satellite Image Analysis Technologies for Disaster Detection", titleKo: "재난·재해 탐지를 위한 위성영상 분석 기반 기술 개발", funder: "Ministry of Education, Republic of Korea", funderKo: "교육부", period: "2026.06 – Present", ongoing: true },
  { title: "Enhancing Flood Detection and Mapping by Using PolSAR, Metaheuristic, and Deep Learning Algorithms", titleKo: "PolSAR, 메타휴리스틱, 딥러닝 알고리즘을 이용한 홍수 탐지 및 지도화 고도화", funder: "National Science Foundation (NASA RII Track-4)", funderKo: "미국 국립과학재단 (NSF, NASA RII Track-4)", period: "2024.01 – 2026.02", ongoing: false },
  { title: "Forecasting Evapotranspiration and Rainfall for Water Resources Conservation and Sustainable Agriculture", titleKo: "수자원 보전과 지속 가능한 농업을 위한 증발산 및 강우 예측", funder: "United States Department of Agriculture", funderKo: "미국 농무부 (USDA)", period: "2023.05 – 2023.12", ongoing: false },
  { title: "Study on the Construction and Validation of Standard/Raw CCTV Rainfall & Snowfall Video Datasets", titleKo: "강우/강설 추정을 위한 CCTV 영상 표준/원천 DB 구축 및 실증화 방안 연구", funder: "Korea Conformity Laboratories (KCL)", funderKo: "한국건설생활환경시험연구원 (KCL)", period: "2022.11 – 2023.02", ongoing: false },
  { title: "Field Quality Inspection Service for Sangju Calibration Observatory (2022)", titleKo: "2022년 상주검정관측소 현장품질 용역", funder: "JCOMS Co., Ltd.", funderKo: "제이컴스", period: "2022.11 – 2023.02", ongoing: false },
  { title: "Development of Rainfall Scenarios Considering Temporal Characteristics of Independent Rainfall Events", titleKo: "독립호우사상의 시간특성을 고려한 강우시나리오 작성", funder: "Korea Institute of Civil Engineering and Building Technology (KICT)", funderKo: "한국건설기술연구원 (KICT)", period: "2022.11 – 2022.12", ongoing: false },
  { title: "Development of AI-based Rainfall Estimation Model Using Multisensor (Principal Investigator)", titleKo: "다중센서를 이용한 인공지능 기반 강우량 산정 모형 개발 (연구책임자)", funder: "Ministry of Education", funderKo: "교육부", period: "2022.05 – 2023.10", ongoing: false },
  { title: "Construction of Rainfall Video Database Under Various Conditions Using CCTV", titleKo: "CCTV를 활용한 다양한 조건에서의 강수영상 DB구축", funder: "Korea Conformity Laboratories (KCL)", funderKo: "한국건설생활환경시험연구원 (KCL)", period: "2021.10 – 2021.12", ongoing: false },
  { title: "Construction and Analysis of Calibration Instrument Data for Rainfall Radar", titleKo: "강우레이더 검정 관측기기 자료 구축 및 분석", funder: "Korea Institute of Civil Engineering and Building Technology (KICT)", funderKo: "한국건설기술연구원 (KICT)", period: "2021.10 – 2021.12", ongoing: false },
  { title: "Research on CCTV Image-based Precipitation Estimation Method (I) & (II)", titleKo: "CCTV영상 기반 강수량 산정 방안 연구 (I)·(II)", funder: "Korea Meteorological Institute (KMI)", funderKo: "한국기상산업기술원", period: "2021.09 – 2023.04", ongoing: false }
];

/* ---------------- 논문 ----------------
   type: "intl" SCIE 등재 국제학술지 / "kr" KCI 등재 국내학술지 (화면에 SCIE, KCI & Scopus로 표시되므로 비등재 논문은 넣지 말 것) / "conf" 국제학술대회 / "patent" 특허
   featured: true → 홈 화면 "Selected Publications"에 표시
   note: 수상 등 배지 (예: "Best Case Study")
*/
window.PUBS = [
  // ===== International Journals =====
  { type: "intl", year: 2026, featured: true, authors: "Lee, J., & Kim, B.-R.*", title: "Effects of target formulation, model architecture, and rainfall information on hourly inflow forecasting for sustainable reservoir operation: a benchmark for 13 Korean multipurpose dams", venue: "Sustainability, 18(23), 12336", doi: "10.3390/su182312336" },
  { type: "intl", year: 2026, featured: true, authors: "Kim, S., Lee, J., Janizadeh, S., Bateni, S. M., Kim, D., Jun, C., Auligne, T., & Heggy, E.", title: "Enhancing flood mapping precision through C-band PolSAR decompositions and feature-optimized deep learning", venue: "Geoscience Frontiers, 102473", doi: "10.1016/j.gsf.2026.102473" },
  { type: "intl", year: 2026, authors: "Kivi, S. S., Lee, J., Bateni, S. M., Deenik, J., Jun, C., Kim, D., & Jamei, M.", title: "Unraveling the effects of univariate and multivariate signal decomposition techniques on daily reference evapotranspiration forecasting", venue: "Computers and Electronics in Agriculture, 112451", doi: "10.1016/j.compag.2026.112451" },
  { type: "intl", year: 2026, featured: true, authors: "Lee, J., Bateni, S. M., Kim, D., Jun, C., Babcock, R., & Azizi, S.", title: "An integrated data decomposition and feature selection–based hybrid machine learning framework for enhanced hourly wastewater inflow forecasting at a wastewater treatment plant in Oahu, Hawaii", venue: "Journal of Hydrology: Regional Studies, 67, 103877", doi: "10.1016/j.ejrh.2026.103877" },
  { type: "intl", year: 2026, authors: "Kim, S., Kim, D., Lee, J., Bateni, S. M., Ahmad, W., & Park, J.*", title: "A novel approach of mapping snow disaster-prone areas based on areal disaster density optimization: a case study of South Korea", venue: "Natural Hazards, 122(2), 80", doi: "10.1007/s11069-025-07761-8" },
  { type: "intl", year: 2026, featured: true, authors: "Lee, J., Janizadeh, S., Melancon, A., Bateni, S. M., Kim, D., Molthan, A., Jun, C.*, Farhadiani, R., Homayouni, S., & Dinka, M.", title: "Flood detection using PolSAR decomposition, feature selection, and deep learning", venue: "Gondwana Research, 152, 212–233", doi: "10.1016/j.gr.2025.06.022" },
  { type: "intl", year: 2025, featured: true, authors: "Lee, J., Cho, E., Jun, C., Najafi, M. R., Yoo, C., & Na, W.*", title: "Observed intensification of temporally compound dry–wet transitions and serial combinations across East Asia", venue: "Science of The Total Environment, 1002, 180591", doi: "10.1016/j.scitotenv.2025.180591" },
  { type: "intl", year: 2025, authors: "Saleem, M. A., Shoaib, M., Hashim, S., et al.", title: "Projecting future climate extremes in the glacier-fed upper Indus basin using machine learning based downscaling of CMIP6 GCMs", venue: "Theoretical and Applied Climatology, 156, 567", doi: "10.1007/s00704-025-05793-5" },
  { type: "intl", year: 2025, authors: "Hwang, S., Lee, J., De Michele, C., Byun, J., Jung, D., & Jun, C.*", title: "Rainfall intensity estimation via raindrop sounds leveraging convolutional neural networks and low-cost IoT sensors", venue: "Steel and Composite Structures, 56(6), 539–550", doi: "10.12989/scs.2025.56.6.539" },
  { type: "intl", year: 2025, authors: "Saleem, M. A., Shoaib, M., Hashim, S., Shoaib, M., Farid, H. U., Ghaffar, M. A., Ismail, M., Ameen, A., Lee, J., Inam, M. A., & Jun, C.", title: "Machine learning-based streamflow projections in the Upper Indus Basin under CMIP6 climate scenarios", venue: "Physics and Chemistry of the Earth, 140, 104035", doi: "10.1016/j.pce.2025.104035" },
  { type: "intl", year: 2025, authors: "Iftakhar, N., Islam, F., Hussain, M. I., Ahmad, M. N., Lee, J., Rehman, N. U., Qaysi, S., Alarifi, N., & Youssef, Y. M.*", title: "Revealing land-use dynamics on thermal environment of riverine cities under climate variability using remote sensing and geospatial techniques", venue: "ISPRS International Journal of Geo-Information, 14(1), 13", doi: "10.3390/ijgi14010013" },
  { type: "intl", year: 2024, authors: "Lee, J., Yoo, C.*, & Hong, S.", title: "Limited applicability of rational formula in the presence of storage effect", venue: "Steel and Composite Structures, 53(6), 749–761", doi: "10.12989/scs.2024.53.6.749" },
  { type: "intl", year: 2024, authors: "Sathiyamurthi, S., Subbarayan, S., Ramya, M., Sivasakthi, M., Gobi, R., Qaysi, S., Kumar, S. P., Lee, J., Alarifi, N., Wahba, M., & Youssef, Y. M.*", title: "Advancing agricultural land suitability in urbanized semi-arid environments: insights from geospatial and machine learning approaches", venue: "ISPRS International Journal of Geo-Information, 13(12), 436", doi: "10.3390/ijgi13120436" },
  { type: "intl", year: 2024, authors: "Cha, H., Baik, J., Lee, J., Na, W., & Jun, C.*", title: "Generation of rainfall scenarios based on rainfall transition probability to determine temporal distribution of independent rainstorms", venue: "Stochastic Environmental Research and Risk Assessment, 1–19", doi: "10.1007/s00477-024-02844-7" },
  { type: "intl", year: 2024, authors: "Lee, J., Oh, S.*, Baik, J., Jun, C., Seo, J., & Lee, E. H.*", title: "Grid-based precipitation quantile estimation considering homogeneity using ERA5-Land data for the Korean Peninsula", venue: "Sustainability, 16, 9295", doi: "10.3390/su16219295" },
  { type: "intl", year: 2024, authors: "Osmani, S. A., Jun, C.*, Baik, J., Lee, J., & Narimani, R.", title: "Wavelet-based precipitation preprocessing for improved drought forecasting: a machine learning approach using tunable Q-factor wavelet transform and maximum overlap discrete wavelet transform", venue: "Expert Systems with Applications, 124962", doi: "10.1016/j.eswa.2024.124962" },
  { type: "intl", year: 2024, authors: "Hwang, S., Jun, C., De Michele, C., Kim, H.-J., & Lee, J.*", title: "Rainfall observation leveraging raindrop sounds acquired using waterproof enclosure: exploring optimal length of sounds for frequency analysis", venue: "Sensors, 24(13), 4281", doi: "10.3390/s24134281" },
  { type: "intl", year: 2024, featured: true, authors: "Lee, J.*, Bateni, S. M., Jun, C.*, Heggy, E., Jamei, M., Kim, D., Ghafouri, H. R., & Deenik, J. L.", title: "Hybrid machine learning system based on multivariate data decomposition and feature selection for improved multitemporal evapotranspiration forecasting", venue: "Engineering Applications of Artificial Intelligence, 135, 108744", doi: "10.1016/j.engappai.2024.108744" },
  { type: "intl", year: 2024, authors: "Oh, S., Lee, J.*, Baik, J., Jun, C., & Lee, E. H.*", title: "Morphometric analysis using geographical information system and the relationship with precipitation quantiles of major dam basins in South Korea", venue: "Water, 16(7), 1053", doi: "10.3390/w16071053" },
  { type: "intl", year: 2024, authors: "Lee, J., & Yoo, C.*", title: "Comparing approaches for obtaining downstream hydraulic geometry in two Korean basins: focusing on peak flow velocity", venue: "Journal of Hydrology, 635, 131156", doi: "10.1016/j.jhydrol.2024.131156" },
  { type: "intl", year: 2023, authors: "Lee, J., Moon, G., Lee, J., Jun, C., & Choi, J.*", title: "Evaluation of methods for estimating long-term flow fluctuations using frequency characteristics from wavelet analysis", venue: "Water, 15(16), 2968", doi: "10.3390/w15162968" },
  { type: "intl", year: 2023, authors: "Narimani, R., Jun, C.*, Nezhad, S. M., Bateni, S. M., Lee, J., & Baik, J.", title: "The role of climate conditions and groundwater on baseflow separation in Urmia Lake Basin, Iran", venue: "Journal of Hydrology: Regional Studies, 47, 101383", doi: "10.1016/j.ejrh.2023.101383" },
  { type: "intl", year: 2023, featured: true, authors: "Lee, J., Byun, J., Baik, J., Jun, C., & Kim, H. J.*", title: "Estimation of raindrop size distribution and rain rate with infrared surveillance camera in dark conditions", venue: "Atmospheric Measurement Techniques, 16, 707–725", doi: "10.5194/amt-16-707-2023" },
  { type: "intl", year: 2023, authors: "Lee, J., & Yoo, C.*", title: "Determination of Clark unit hydrograph parameters for estimating probable maximum flood", venue: "Hydrology Research, 54(2), 245–264", doi: "10.2166/nh.2023.120" },
  { type: "intl", year: 2022, authors: "Osmani, S. A., Kim, J. S., Jun, C.*, Sumon, M., Baik, J., & Lee, J.", title: "Prediction of monthly dry days with machine learning algorithms: a case study in Northern Bangladesh", venue: "Scientific Reports, 12(1), 1–21", doi: "10.1038/s41598-022-23436-x" },
  { type: "intl", year: 2022, authors: "Lee, J., & Yoo, C.*", title: "Use of basin outlet velocity to determine the basin concentration time and storage coefficient", venue: "Hydrology Research, 53(10), 1304–1320", doi: "10.2166/nh.2022.066" },
  { type: "intl", year: 2020, authors: "Yoo, C., Shin, H., & Lee, J.*", title: "Evaluation of the storage effect considering possible redevelopment options of the Peace Dam in South Korea", venue: "Water, 12(6), 1674", doi: "10.3390/w12061674" },
  { type: "intl", year: 2019, authors: "Yoo, C., Lee, J.*, Chang, K., & Yang, D.", title: "Sensitivity evaluation of the flash flood warning system introduced to ungauged small mountainous basins in Korea", venue: "Journal of Mountain Science, 16(5), 971–990", doi: "10.1007/s11629-018-4984-4" },
  { type: "intl", year: 2018, authors: "Lee, J., Park, K., & Yoo, C.*", title: "Bias from rainfall spatial distribution in the application of areal reduction factor", venue: "KSCE Journal of Civil Engineering, 22(12), 5229–5241", doi: "10.1007/s12205-017-1773-5" },
  { type: "intl", year: 2017, authors: "Yoo, C.*, Jun, C., & Lee, J.", title: "Storage effect of dam reservoirs: evaluation of three nonlinear reservoir models", venue: "Water Science and Technology: Water Supply, 17(5), 1436–1446", doi: "10.2166/ws.2017.008" },
  { type: "intl", year: 2017, authors: "Yoo, C.*, Lee, J., & Lee, M.", title: "Parameter estimation of the Muskingum channel flood-routing model in ungauged channel reaches", venue: "Journal of Hydrologic Engineering, 22(7), 05017005", doi: "10.1061/(ASCE)HE.1943-5584.0001507", note: "Best Case Study" },
  { type: "intl", year: 2016, authors: "Yoo, C., Lee, J., & Ro, Y.*", title: "Markov chain decomposition of monthly rainfall into daily rainfall: evaluation of climate change impact", venue: "Advances in Meteorology, 2016", doi: "10.1155/2016/7957490" },

  // ===== Korean Journals =====
  { type: "kr", year: 2023, authors: "Cha, H., Lee, J., Jun, C., Byun, J., & Baik, J.*", title: "A comprehensive analysis of temporal characteristics in independent rainstorm events in Seoul: focusing on changes in unit time and secondary peak constant", venue: "Journal of Korea Water Resources Association, 56(11), 785–799", doi: "10.3741/JKWRA.2023.56.11.785" },
  { type: "kr", year: 2023, authors: "Byun, J., Jun, C., Kim, H. J., Lee, J. J., Park, H., & Lee, J.*", title: "Rainfall image DB construction for rainfall intensity estimation from CCTV videos: focusing on experimental data in a climatic environment chamber", venue: "Journal of Korea Water Resources Association, 56(6), 403–417", doi: "10.3741/JKWRA.2023.56.6.403" },
  { type: "kr", year: 2023, authors: "Cha, H., Jun, C., Lee, J., & Baik, J.*", title: "Evaluation of air quality monitoring networks in Korea: focusing on wind direction and speed", venue: "Journal of the Korean Society of Hazard Mitigation, 23(2), 1–13", doi: "10.9798/KOSHAM.2023.23.2.1" },
  { type: "kr", year: 2022, authors: "Lee, J., & Yoo, C.*", title: "Extension methods of non-stationary time series based on wavelet analysis", venue: "Journal of the Korean Society of Hazard Mitigation, 22(6), 41–53", doi: "10.9798/KOSHAM.2022.22.6.41" },
  { type: "kr", year: 2022, authors: "Baik, J., Park, J., Jun, C., & Lee, J.*", title: "Adequacy of the GK-2A AMI land surface temperature product according to geographic factors and compared with other satellite products (MODIS and S-VIRRS)", venue: "Journal of the Korean Society of Hazard Mitigation, 22(3), 15–23", doi: "10.9798/KOSHAM.2022.22.3.15" },
  { type: "kr", year: 2022, authors: "Lee, J., Jun, C., Kim, H. J., Byun, J., & Baik, J.*", title: "Estimation of grid-type precipitation quantile using satellite based re-analysis precipitation data in Korean peninsula", venue: "Journal of Korea Water Resources Association, 55(6), 447–459", doi: "10.3741/JKWRA.2022.55.6.447" },
  { type: "kr", year: 2022, authors: "Lee, J., Byun, J., Hwang, S., Jun, C., & Baik, J.*", title: "Spatiotemporal analysis of variability in domestic PM10 data using grid based spatial interpolation method", venue: "Journal of the Korean Society of Hazard Mitigation, 22(1), 7–19", doi: "10.9798/KOSHAM.2022.22.1.7" },
  { type: "kr", year: 2019, authors: "Lee, J., Lee, H., & Yoo, C.*", title: "Selection of mother wavelet for bivariate wavelet analysis", venue: "Journal of Korea Water Resources Association, 52(11), 905–916", doi: "10.3741/JKWRA.2019.52.11.905" },
  { type: "kr", year: 2019, authors: "Lee, J., & Yoo, C.*", title: "Application of the modified rational formula to time-distributed rainfall events and comparison with the rational formula application", venue: "Journal of the Korean Society of Hazard Mitigation, 19(5), 253–261", doi: "10.9798/KOSHAM.2019.19.5.253" },
  { type: "kr", year: 2019, authors: "Lee, H., Lee, J., & Yoo, C.*", title: "Selecting a mother wavelet for univariate wavelet analysis of time series data", venue: "Journal of Korea Water Resources Association, 52(8), 575–587", doi: "10.3741/JKWRA.2019.52.8.575" },
  { type: "kr", year: 2017, authors: "Song, S., Lee, J., Cho, E., & Yoo, C.*", title: "Comparative evaluation of hydrological cycle in South and North Korea using a land surface model", venue: "Journal of Wetlands Research, 19(1), 16–29", doi: "10.17663/JWR.2017.19.1.016" },
  { type: "kr", year: 2017, authors: "Na, W., Cho, E., Lee, J., & Yoo, C.*", title: "Mean-field-bias correction of the rainfall forecasts using backward storm tracking", venue: "Journal of the Korean Society of Hazard Mitigation, 17(1), 253–263", doi: "10.9798/KOSHAM.2017.17.1.253" },
  { type: "kr", year: 2017, authors: "Ro, Y., Lee, J., Cho, E., & Yoo, C.*", title: "Hydrologic regionalization of basin using multivariate statistical analysis: a case study of Gyeonggi-do 30 districts", venue: "Journal of the Korean Society of Hazard Mitigation, 17(1), 287–300", doi: "10.9798/KOSHAM.2017.17.1.287" },
  { type: "kr", year: 2016, authors: "Cho, E., Lee, J., & Yoo, C.*", title: "Performance evaluation of CMIP5 GCMs using CSEOF analysis", venue: "Journal of the Korean Society of Hazard Mitigation, 16(1), 265–273", doi: "10.9798/KOSHAM.2016.16.1.265" },
  { type: "kr", year: 2015, authors: "Yoo, C., Lee, J.*, Cho, E., Zhu, J. H., & Choi, H.", title: "Evaluation of rain garden for infiltration capability and runoff reduction efficiency", venue: "Journal of Wetlands Research, 17(1), 101–111", doi: "10.17663/JWR.2015.17.1.101" },

  // ===== International Conferences =====
  { type: "conf", year: 2025, authors: "Hwang, S., Ku, S., Lee, J., Byun, J., Sung, J., Cho, M., & Jun, C.", title: "Acoustic-based rainfall observation system for citizen science: leveraging low-cost IoT sensors", venue: "2nd International Sociohydrology Conference, Tokyo, Japan" },
  { type: "conf", year: 2025, authors: "Cha, H., Baik, J., Lee, J., Na, W., & Jun, C.", title: "Development of rainfall scenario with transition probability reflecting on temporal distribution of heavy rainstorm events", venue: "EGU General Assembly 2025, Vienna, Austria" },
  { type: "conf", year: 2024, authors: "Cha, H., Baik, J., Lee, J., Na, W., & Jun, C.", title: "Development of rainfall generator with transition probability focusing on temporal distribution of heavy rainstorm events", venue: "10th International Conference on Water Resource and Environment, Hong Kong" },
  { type: "conf", year: 2024, authors: "Lee, J., Janizadeh, S., Bateni, S. M., Melancon, A., & Molthan, A.", title: "Flood detection by using PolSAR decompositions and the deep residual U-Net approach to enhance food security", venue: "79th SWCS International Annual Conference, South Carolina, USA" },
  { type: "conf", year: 2024, authors: "Hwang, S., Lee, J., Byun, J., Park, K., & Jun, C.", title: "Rainfall intensity estimation based on raindrops sound: leveraging the convolutional neural network for analyzing spectrogram", venue: "EGU General Assembly 2024, Vienna, Austria" },
  { type: "conf", year: 2024, authors: "Cha, H., Baik, J., Kim, H.-J., Lee, J., Byun, J., & Jun, C.", title: "Unveiling the geodetic distribution of temporal characteristics in rainstorm events across Republic of Korea", venue: "EGU General Assembly 2024, Vienna, Austria" },
  { type: "conf", year: 2023, authors: "Khoshkam, H., Valipour, M., Bateni, S. M., Jun, C., Kim, D., Lee, J., Ameri, R., & Band, S. S.", title: "Forecasting rainfall in different climates across the Contiguous United States using a hybrid deep learning model", venue: "AGU Fall Meeting 2023, San Francisco, CA, USA" },
  { type: "conf", year: 2023, authors: "Cha, H., Baik, J., Lee, J., Byun, J., & Jun, C.", title: "Unveiling spatiotemporal similarities in rainstorm patterns across Seoul, Republic of Korea", venue: "AGU Fall Meeting 2023, San Francisco, CA, USA" },
  { type: "conf", year: 2023, authors: "Cha, H., Baik, J., Lee, J., Byun, J., & Jun, C.", title: "Unveiling temporal changes in peak rainfall patterns: a focus on the secondary peak constant at Seoul", venue: "MedGU Annual Meeting 2023, Marrakech, Morocco" },
  { type: "conf", year: 2023, authors: "Lee, J., Sayed, M. B., Jun, C., Heggy, E., Jamei, M., Kim, D., & Ghafouri, H. R.", title: "Daily reference evapotranspiration forecasting via novel hybrid machine learning methods to conserve agricultural water resources", venue: "International Conference on Digitalization and AI in Agricultural Management, Stockholm, Sweden" },
  { type: "conf", year: 2023, authors: "Osmani, S. A., Narimani, R., Baik, J., Lee, J., & Jun, C.", title: "Coupling machine learning algorithms with the tunable Q-factor wavelet transform in forecasting the SPEI at the Bogra Station in Bangladesh", venue: "12th World Congress of the EWRA, Thessaloniki, Greece" },
  { type: "conf", year: 2023, authors: "Hwang, S., Lee, J., Sung, J., Kim, H., Kim, B., & Jun, C.", title: "Precipitation measurement from raindrops' sound and touch signals", venue: "EGU General Assembly 2023, Vienna, Austria" },
  { type: "conf", year: 2023, authors: "Byun, J., Lee, J., Kim, H.-J., & Jun, C.", title: "Real-time rainfall estimation using binarized rain streak images in surveillance cameras", venue: "EGU General Assembly 2023, Vienna, Austria" },
  { type: "conf", year: 2022, authors: "Cha, H., Baik, J., Kim, H., Lee, J., Byun, J., Park, K., Sung, J., Hwang, S., & Jun, C.", title: "An investigation on the relationship between integrated water vapor and standardized precipitation index: a case study of the Northern Part of Africa", venue: "MedGU Annual Meeting 2022, Marrakech, Morocco" },
  { type: "conf", year: 2022, authors: "Lee, J., Hwang, S., Baik, J., Kim, H.-J., & Jun, C.", title: "A rhapsody in the rain: sound, drop size distribution, and rain rate", venue: "AGU Fall Meeting 2022, Chicago, IL, USA" },
  { type: "conf", year: 2022, authors: "Kim, H.-J., Baik, J., Cha, H., Lee, J., & Jun, C.", title: "A role of water vapor from the atmospheric river on precipitation development", venue: "AGU Fall Meeting 2022, Chicago, IL, USA" },
  { type: "conf", year: 2022, authors: "Lee, J., Yoo, C., & Jun, C.", title: "Investigating the relationship between flow fluctuation and basin characteristics of the dam basins", venue: "Structures 22, Seoul, Korea" },
  { type: "conf", year: 2022, authors: "Nezhad, S., Jun, C., Narimani, R., Byun, J., Baik, J., & Lee, J.", title: "Investigating roles of baseflow on water level in Lake Urmia, Iran", venue: "EGU General Assembly 2022, Vienna, Austria" },
  { type: "conf", year: 2022, authors: "Lee, J., Baik, J., Byun, J., Park, K., & Jun, C.", title: "Assessment of probability precipitation using high resolution precipitation dataset in Korean Peninsula", venue: "IWA Water Safety Conference 2022, Narvik, Norway" },
  { type: "conf", year: 2018, authors: "Lee, J., Yoo, C., & Tung, Y.", title: "Evaluation of rain garden for infiltration capability and runoff reduction", venue: "4th International Conference on Water Resource and Environment (WRE2018), Kaohsiung, Taiwan" },
  { type: "conf", year: 2017, authors: "Lee, J., Cho, E., & Yoo, C.", title: "Consideration of storm shape in the application of areal reduction factor", venue: "22nd International Congress on Modelling and Simulation (MODSIM2017), Tasmania, Australia" },
  { type: "conf", year: 2017, authors: "Cho, E., Song, S., & Lee, J.", title: "Analysis and evaluation of soil moisture data simulated by the VIC model: application to the Korean Peninsula", venue: "AOGS 14th Annual Meeting, Singapore" },
  { type: "conf", year: 2016, authors: "Cho, E., Lee, J., Song, S., Lee, M., Na, W., & Lee, Y.", title: "Uncertainty analysis of CMIP5 general circulation models using cyclostationary empirical orthogonal function", venue: "AOGS 13th Annual Meeting, Beijing, China" },
  { type: "conf", year: 2015, authors: "Lee, J., Cho, E., Lee, M., & Zhu, J.", title: "Evaluation of rain garden for infiltration capability and runoff reduction efficiency", venue: "AOGS 12th Annual Meeting & APHW 7th Conference, Singapore" },
  { type: "conf", year: 2015, authors: "Cho, E., Lee, J., & Song, S.", title: "Applicability evaluation of bivariate frequency analysis using copula", venue: "AOGS 12th Annual Meeting & APHW 7th Conference, Singapore" },
  { type: "conf", year: 2014, authors: "Jun, C., Zhu, J. H., Lee, J., Cho, E., & Yoo, C.", title: "Comparison of storage effect in South and North Han River basin in Korea with concept of storage coefficient", venue: "AOGS 11th Annual Meeting, Sapporo, Japan" },

  // ===== Patents (Applications) — status: "filed" keeps them out of the "Registered patents" count =====
  { type: "patent", year: 2026, status: "filed", authors: "Seo, B.-G., Lee, J., Jo, G., & Cho, H.", title: "System and method for calculating personalized meal portions and intake ratios for individual food items based on appetite patterns at different time points within a GLP-1 medication dosing cycle", venue: "Korean Patent Application No. 10-2026-0233733 (filed 2026.11.19)" },
  // ===== Patents (Registered) =====
  { type: "patent", year: 2026, authors: "Jun, C., Kim, H., Lee, J., & Byun, J.", title: "System and method for distinguishing rainfall and snowfall using CCTV images", venue: "Korean Patent No. 10-2989545" },
  { type: "patent", year: 2025, authors: "Jun, C., Byun, J., Lee, J., & Kim, H.", title: "System and method for generating a rain-streak dataset based on real-environment rainfall images", venue: "Korean Patent No. 10-2856324" },
  { type: "patent", year: 2025, authors: "Jun, C., Cha, H., Lee, J., Baik, J., & Byun, J.", title: "System and method for constructing rainfall scenarios considering the temporal distribution characteristics of actual heavy rainfall events", venue: "Korean Patent No. 10-2856315" },
  { type: "patent", year: 2025, authors: "Jun, C., Baik, J., Lee, J., Byun, J., Hwang, S., & Sung, J.", title: "Method for providing rainfall information using a moving unit equipped with a vibration sensor", venue: "Korean Patent No. 10-2750951" },
  { type: "patent", year: 2024, authors: "Jun, C., Baik, J., Lee, J., Byun, J., Hwang, S., & Sung, J.", title: "System and method for classifying real-time rainfall intensity based on rainfall acoustic frequency analysis", venue: "Korean Patent No. 10-2692441" }
];

/* =========================================================
   Links page (links.html)
   - group > sections > items { name, url, icon, desc }
   - 새 링크는 해당 섹션의 items에 한 줄 추가하면 됩니다.
   - icon: 그 사이트 아이콘 이미지 주소 (생략하면 이름 첫 글자가 표시됨)
   ========================================================= */
const GOV = "https://www.hrfco.go.kr/images/favicon.ico";   // Korean government emblem
const KMA = "https://www.weather.go.kr/w/logo_mark.png";      // Korea Meteorological Administration
const HNU = "https://gra.hannam.ac.kr/wp-content/uploads/2020/07/cropped-icon-180x180.png"; // Hannam University emblem
window.LINKS = [
  {
    group: "Water Resources", groupKo: "수자원",
    sections: [
      { title: "Korea · Water Data & Flood Forecasting", titleKo: "국내 · 수자원 데이터와 홍수 예보", items: [
        { name: "WAMIS", nameKo: "국가수자원관리종합정보시스템 (WAMIS)", url: "https://www.wamis.go.kr", icon: GOV, desc: "National water resources information system — stage, rainfall, dams", descKo: "수위, 강우, 댐 등 국가 수자원 정보" },
        { name: "Han River Flood Control Office", nameKo: "한강홍수통제소", url: "https://www.hrfco.go.kr", icon: GOV, desc: "Real-time flood forecasts and hydrological data", descKo: "실시간 홍수예보와 수문 자료" },
        { name: "Geum River Flood Control Office", nameKo: "금강홍수통제소", url: "https://www.geumriver.go.kr", icon: GOV, desc: "Flood forecasting for the Geum River basin (Daejeon)", descKo: "금강 유역 홍수예보 (대전)" },
        { name: "Nakdong River Flood Control Office", nameKo: "낙동강홍수통제소", url: "https://www.nakdongriver.go.kr", icon: GOV, desc: "Flood forecasting for the Nakdong River basin", descKo: "낙동강 유역 홍수예보" },
        { name: "Yeongsan River Flood Control Office", nameKo: "영산강홍수통제소", url: "https://www.yeongsanriver.go.kr", icon: "https://www.yeongsanriver.go.kr/_KOR/img/favicon.ico", desc: "Flood forecasting for the Yeongsan & Seomjin basins", descKo: "영산강·섬진강 유역 홍수예보" },
        { name: "Flood Risk Map Information System", nameKo: "홍수위험지도 정보시스템", url: "https://www.floodmap.go.kr", icon: "https://www.floodmap.go.kr/img/favicon_180.png", desc: "National flood inundation risk maps", descKo: "전국 홍수 범람 위험지도" },
        { name: "Korea Institute of Hydrological Survey", nameKo: "한국수자원조사기술원", url: "https://www.kihs.re.kr", icon: "https://www.kihs.re.kr/resources/img/reset/favicon.png", desc: "National hydrological surveys and discharge data", descKo: "국가 수문조사와 유량 자료" },
        { name: "My Water", nameKo: "물정보포털 (My Water)", url: "https://www.water.or.kr", icon: "https://www.water.or.kr/site/kor/pbs/images/common/favicon_apple-icon.png", desc: "Integrated water information portal", descKo: "통합 물 정보 포털" },
        { name: "Water Environment Information System", nameKo: "물환경정보시스템", url: "https://water.nier.go.kr", icon: GOV, desc: "Water quality monitoring data (NIER)", descKo: "수질 측정 자료 (국립환경과학원)" },
        { name: "National Drought Information Portal", nameKo: "국가가뭄정보포털", url: "https://www.drought.go.kr", icon: "https://www.drought.go.kr/favicon.ico", desc: "Drought monitoring and outlooks", descKo: "가뭄 감시와 전망" }
      ]},
      { title: "Korea · Weather & Climate", titleKo: "국내 · 기상과 기후", items: [
        { name: "KMA Weather Nuri", nameKo: "기상청 날씨누리", url: "https://www.weather.go.kr/w/index.do", icon: KMA, desc: "Korea Meteorological Administration forecasts and observations", descKo: "기상청 예보와 관측 정보" },
        { name: "KMA Open MET Data Portal", nameKo: "기상자료개방포털", url: "https://data.kma.go.kr", icon: "https://data.kma.go.kr/favicon.ico", desc: "Historical meteorological data downloads", descKo: "과거 기상 자료 내려받기" },
        { name: "KMA API Hub", nameKo: "기상청 API허브", url: "https://apihub.kma.go.kr", icon: KMA, desc: "Programmatic access to KMA data", descKo: "기상청 자료를 API로 이용" },
        { name: "National Meteorological Satellite Center", nameKo: "국가기상위성센터", url: "https://nmsc.kma.go.kr", icon: KMA, desc: "GK-2A satellite imagery and products", descKo: "천리안위성 2A호 영상과 산출물" }
      ]},
      { title: "Korea · Agencies & Institutes", titleKo: "국내 · 정부·공공기관", items: [
        { name: "Ministry of Climate, Energy and Environment", nameKo: "기후에너지환경부", url: "https://www.mcee.go.kr", icon: GOV, desc: "National climate, environment, and water policy", descKo: "기후·환경·물 정책" },
        { name: "K-water", url: "https://www.kwater.or.kr", icon: "https://www.kwater.or.kr/web/images/comm/iphone_favicon.png", desc: "Korea Water Resources Corporation", descKo: "한국수자원공사" },
        { name: "KICT", nameKo: "한국건설기술연구원 (KICT)", url: "https://www.kict.re.kr", desc: "Korea Institute of Civil Engineering and Building Technology", descKo: "건설·수자원 분야 정부출연연구기관" },
        { name: "Public Data Portal", nameKo: "공공데이터포털", url: "https://www.data.go.kr", icon: "https://www.data.go.kr/common/img/favicon/favicon_192.png", desc: "Korean government open data and APIs", descKo: "정부 공공데이터와 오픈 API" },
        { name: "Disaster & Safety Data Platform", nameKo: "재난안전데이터공유플랫폼", url: "https://www.safetydata.go.kr", icon: "https://www.safetydata.go.kr/img/favicon.ico", desc: "Open disaster and safety data from the Ministry of the Interior and Safety", descKo: "행정안전부의 재난·안전 공공데이터" }
      ]},
      { title: "Global Data & Remote Sensing", titleKo: "해외 데이터와 원격탐사", items: [
        { name: "NASA Earthdata", url: "https://www.earthdata.nasa.gov", icon: "https://www.earthdata.nasa.gov/themes/custom/project/hds_earthdata/favicon.ico", desc: "Gateway to NASA Earth observation data", descKo: "NASA 지구관측 자료 통합 포털" },
        { name: "NASA GPM", url: "https://gpm.nasa.gov", icon: "https://gpm.nasa.gov/themes/custom/pmm_bs/favicon.ico", desc: "Global satellite precipitation (IMERG)", descKo: "전지구 위성 강수 자료 (IMERG)" },
        { name: "Copernicus Climate Data Store", url: "https://cds.climate.copernicus.eu", icon: "https://cds.climate.copernicus.eu/_next/static/media/favicon.fa94f50f.ico", desc: "ERA5 reanalysis and climate datasets", descKo: "ERA5 재분석 자료와 기후 데이터" },
        { name: "Copernicus Browser", url: "https://browser.dataspace.copernicus.eu", icon: "https://browser.dataspace.copernicus.eu/apple-touch-icon.png", desc: "Browse and download Sentinel imagery", descKo: "Sentinel 위성영상 조회와 다운로드" },
        { name: "USGS EarthExplorer", url: "https://earthexplorer.usgs.gov", icon: "https://ims.cr.usgs.gov/lib/web/explorer_favicon.ico", desc: "Landsat and other satellite imagery", descKo: "Landsat 등 위성영상 검색과 다운로드" },
        { name: "Google Earth Engine", url: "https://earthengine.google.com", icon: "https://earthengine.google.com/static/images/earth_engine_icon.png", desc: "Cloud platform for geospatial analysis", descKo: "클라우드 기반 공간분석 플랫폼" },
        { name: "NOAA NCEI", url: "https://www.ncei.noaa.gov", icon: "https://www.ncei.noaa.gov/themes/custom/ncei/favicon.ico", desc: "Global climate and weather archives", descKo: "전지구 기후·기상 자료 보관소" },
        { name: "GloFAS", url: "https://global-flood.emergency.copernicus.eu", icon: "https://www.google.com/s2/favicons?domain=global-flood.emergency.copernicus.eu&sz=64", desc: "Copernicus Global Flood Awareness System", descKo: "코페르니쿠스 전지구 홍수 인지 시스템" },
        { name: "GRDC", url: "https://grdc.bafg.de", icon: "https://grdc.bafg.de/images/logos/GRDC4C_Neu_100.svg", desc: "Global Runoff Data Centre — river discharge", descKo: "전지구 하천 유량 자료 센터" },
        { name: "HydroSHEDS", url: "https://www.hydrosheds.org", icon: "https://cdn.prod.website-files.com/602eb43d42a3b5553a4f134c/6244be3431f13d6742fc25a5_Favicon-256.png", desc: "Global river networks and watersheds", descKo: "전지구 하천망과 유역 자료" },
        { name: "CHIRPS", url: "https://www.chc.ucsb.edu/data/chirps", icon: "https://www.chc.ucsb.edu/sites/default/themes/at_lsit/images/department/ucsb_favicon.ico", desc: "Quasi-global gauge–satellite rainfall dataset", descKo: "관측소와 위성을 결합한 준전지구 강우 자료" }
      ]},
      { title: "International Organizations", titleKo: "국제기구", items: [
        { name: "WMO", url: "https://wmo.int", icon: "https://wmo.int/themes/custom/server_theme/dist/images/favicons/apple-touch-icon.png", desc: "World Meteorological Organization", descKo: "세계기상기구" },
        { name: "UNESCO IHP", url: "https://www.unesco.org/en/ihp", icon: "https://www.unesco.org/themes/custom/bunesco8/icon.svg", desc: "Intergovernmental Hydrological Programme", descKo: "유네스코 정부간 수문프로그램" },
        { name: "USGS Water Resources", url: "https://www.usgs.gov/mission-areas/water-resources", icon: "https://www.usgs.gov/themes/custom/usgs_tantalum/favicon.ico", desc: "U.S. water science and data", descKo: "미국 지질조사국의 수자원 과학과 자료" },
        { name: "CUAHSI", url: "https://www.cuahsi.org", icon: "https://www.cuahsi.org/images/favicon.png", desc: "Hydrologic science consortium and data services", descKo: "미국 수문과학 컨소시엄과 자료 서비스" }
      ]},
      { title: "Academic Societies", titleKo: "학회", items: [
        { name: "Korea Water Resources Association", nameKo: "한국수자원학회", url: "https://www.kwra.or.kr", icon: "https://www.kwra.or.kr/media/site_settings/admin_login_logo/favicon.png", desc: "KWRA", descKo: "KWRA" },
        { name: "Korean Society of Civil Engineers", nameKo: "대한토목학회", url: "https://www.ksce.or.kr", icon: "https://www.ksce.or.kr/images/favicon.ico", desc: "KSCE", descKo: "KSCE" },
        { name: "Korean Society of Hazard Mitigation", nameKo: "한국방재학회", url: "https://www.kosham.or.kr", icon: "https://www.kosham.or.kr/custom/104/images/favicon.png", desc: "KOSHAM", descKo: "KOSHAM" },
        { name: "Korean Society of Remote Sensing", nameKo: "대한원격탐사학회", url: "https://www.ksrs.or.kr", icon: "https://www.ksrs.or.kr/favicon.ico", desc: "KSRS", descKo: "KSRS" },
        { name: "GeoAI Data Society", url: "https://www.gaidas.org", icon: "https://www.gaidas.org/image/icon/favicon.ico", desc: "GAIDAS · publisher of GEO DATA", descKo: "GAIDAS · GEO DATA 학술지 발행" },
        { name: "Korean Wetlands Society", nameKo: "한국습지학회", url: "https://www.kwetland.or.kr", icon: "https://www.kwetland.or.kr/images/common/favicon.png", desc: "Journal of Wetlands Research", descKo: "한국습지학회지 발행" }
      ]}
    ]
  },
  {
    group: "Hannam University", groupKo: "한남대학교",
    sections: [
      { title: "Quick Access", titleKo: "바로가기", items: [
        { name: "MY-PORTAL", nameKo: "MY-PORTAL (학교 포털)", url: "https://my.hnu.kr", icon: HNU, desc: "Student & faculty portal (login)", descKo: "학생·교직원 포털 (로그인)" },
        { name: "Groupware", nameKo: "그룹웨어", url: "https://we.hnu.kr", icon: "https://we.hnu.kr/favicon.png", desc: "Faculty & staff groupware (login)", descKo: "교직원 그룹웨어 (로그인)" },
        { name: "HI-CLASS", url: "https://hiclass.hannam.ac.kr", icon: "https://hiclass.hannam.ac.kr/learningx/images/main/favicon.ico", desc: "E-learning system (login)", descKo: "이러닝 시스템 (로그인)" },
        { name: "Industry-Academic Cooperation Foundation", nameKo: "산학협력단", url: "https://sanhak.hannam.ac.kr", icon: "https://sanhak.hannam.ac.kr/static_root/images/common/favicon.png", desc: "Research and industry cooperation", descKo: "연구 및 산학협력 지원" },
        // App link: Google Play by default, App Store on iPhone/iPad (urlIOS)
        { name: "Hey Young Campus", nameKo: "헤이영 캠퍼스", url: "https://play.google.com/store/apps/details?id=com.shinhan.heyoung", urlIOS: "https://apps.apple.com/kr/app/id1605688685",
          icon: "https://play-lh.googleusercontent.com/0ZVxpJR_hft8D5UE9gGNsG1q3UyBcaHMRDwatcY7OdAeE999ICcXdhoHa0SBysOdjH4nsQJPpw6O8qzeveHf3Q=s128", desc: "Mobile student ID & campus app (Shinhan Bank)", descKo: "모바일 학생증·캠퍼스 앱 (신한은행)" }
      ]},
      { title: "University & Department", titleKo: "대학 및 학과", items: [
        { name: "Hannam University", nameKo: "한남대학교", url: "https://www.hnu.kr", icon: HNU, desc: "University homepage (Korean)", descKo: "대학 홈페이지" },
        { name: "Hannam University (English)", nameKo: "한남대학교 (영문)", url: "https://int.hnu.kr/eng/", icon: HNU, desc: "English homepage", descKo: "영문 홈페이지" },
        { name: "College of Engineering", nameKo: "공과대학", url: "https://eng.hannam.ac.kr", icon: "https://eng.hannam.ac.kr/wp-content/uploads/2020/07/cropped-icon-180x180.png", desc: "College homepage", descKo: "단과대학 홈페이지" },
        { name: "Dept. of Civil & Environmental Engineering", nameKo: "건설환경공학과", url: "https://civil.hannam.ac.kr", icon: "https://i0.wp.com/civil.hannam.ac.kr/wp-content/uploads/2020/07/cropped-icon.png?fit=180%2C180&ssl=1", desc: "Department homepage", descKo: "학과 홈페이지" },
        { name: "Graduate School", nameKo: "대학원", url: "https://gra.hannam.ac.kr", icon: HNU, desc: "Graduate programs and admissions", descKo: "대학원 과정과 입학 안내" },
        { name: "Admissions", nameKo: "입학처", url: "https://ibsi.hannam.ac.kr", icon: "https://ibsi.hannam.ac.kr/adms5/images/renew_2022/favicon-96x96.png", desc: "Undergraduate admissions", descKo: "학부 입학 안내" }
      ]},
      { title: "Campus Services", titleKo: "캠퍼스 서비스", items: [
        { name: "Central Library", nameKo: "중앙도서관", url: "https://hanul.hannam.ac.kr", icon: "https://hanul.hannam.ac.kr/image/apple-touch-icon.png", desc: "Books, journals, and databases", descKo: "도서, 학술지, 데이터베이스" },
        { name: "HI-STORY", url: "https://hi.hannam.ac.kr", icon: "https://hi.hannam.ac.kr/static_root/images/common/favicon.png", desc: "Extracurricular & career programs (login)", descKo: "비교과·진로 프로그램 (로그인)" },
        { name: "Academic Calendar", nameKo: "학사일정", url: "https://www.hnu.kr/kor/guide/guide_01_1.html", icon: HNU, desc: "Semester schedule", descKo: "학기별 학사 일정" },
        { name: "Academic Notices", nameKo: "학사공지", url: "https://www.hnu.kr/kor/guide/guide_02.html", icon: HNU, desc: "Academic announcements", descKo: "학사 공지사항" },
        { name: "Center for Teaching & Learning", nameKo: "교수학습개발센터", url: "https://ctl.hannam.ac.kr", icon: HNU, desc: "Teaching and learning support", descKo: "교수·학습 지원" },
        { name: "Career Center", nameKo: "취업·진로 지원", url: "https://job.hnu.kr", icon: HNU, desc: "Jobs and career support", descKo: "채용 정보와 진로 지원" },
        { name: "Dormitory", nameKo: "생활관", url: "https://dormi.hannam.ac.kr", icon: HNU, desc: "Student housing", descKo: "학생 기숙사" }
      ]},
      { title: "Visiting Campus", titleKo: "캠퍼스 방문", items: [
        { name: "Directions", nameKo: "오시는 길", url: "https://www.hnu.kr/kor/about/about_11_1.html", icon: HNU, desc: "How to get to Hannam University", descKo: "한남대학교 찾아오는 길" },
        { name: "Campus Map", nameKo: "캠퍼스 맵", url: "https://www.hannam.ac.kr/data/building.html", icon: HNU, desc: "Buildings on campus", descKo: "캠퍼스 건물 안내" },
        { name: "Commuter Bus", nameKo: "통학버스", url: "https://www.hnu.kr/kor/about/about_11_2.html", icon: HNU, desc: "Shuttle and commuter bus routes", descKo: "셔틀·통학버스 노선" },
        { name: "Campus Phone Directory", nameKo: "교내 전화번호", url: "https://www.hnu.kr/kor/about/about_07_2.html", icon: HNU, desc: "Department and office phone numbers", descKo: "부서별 전화번호 안내" }
      ]}
    ]
  }
];

/* ---------- Software tab (software.html) ----------
   One entry per program. To add one: put its files in assets/files/ (a download) or apps/<id>/ (a web app),
   then add an entry here. Fields: download = file to download, url = page to open (either or both),
   size = shown next to the file name, req = what it needs, note = small print under the button,
   message = a few words from the maker (shown in a box, signed with author), contact = email shown after it,
   icon and shot = small icon and screenshot (optional), <field>Ko = Korean text (optional).
   For a program made by someone else: external = true, links = buttons to its official pages (no file is hosted here),
   source = { url, label, license, licenseUrl, copyright (optional) } shown in a source box. */
window.SOFTWARE = [
  {
    id: "memo-board",
    name: "MemoBoard", nameKo: "메모 보드",
    type: "Windows app", typeKo: "Windows 앱",
    version: "1.3.0", date: "2026-12-11",
    author: "Jinwook Lee", authorKo: "이진욱",
    desc: "A dashboard-style notepad for Windows. The whole window is divided into panes and each pane is a note, so everything stays in view at once.",
    descKo: "화면 전체를 칸으로 나눠 쓰는 Windows용 대시보드형 메모장입니다. 칸 하나가 메모 하나라서 모든 메모가 한눈에 보입니다.",
    features: [
      "Split panes side by side or top and bottom, and drag the borders to resize",
      "A colour for each pane, with simple formatting (bold, lists, dividers)",
      "Paste screenshots and copied pictures straight into a pane with Ctrl+V",
      "Click a picture to resize it from any corner or crop it right in the note; double-click for more editing (pen, highlighter, arrow, box, mosaic, text, rotate)",
      "Sits in the system tray: Ctrl+Shift+M shows or hides it from anywhere, and it can stay on top",
      "Saved on your own PC with a daily backup. No account and no login",
      "Use the same notes on several PCs: move the notes folder into Dropbox or OneDrive",
      "Export the whole board to one file, and import it on another PC",
      "Light and dark themes"
    ],
    featuresKo: [
      "칸 분할(좌우·상하), 경계선을 끌어 크기 조정",
      "칸별 색상과 간단한 서식(굵게, 목록, 구분선)",
      "스크린샷이나 복사한 그림을 Ctrl+V로 칸에 바로 붙여넣기",
      "그림을 누르면 모서리로 크기 조절, 메모 안에서 바로 자르기. 더블클릭하면 더 많은 편집(펜·형광펜·화살표·네모·모자이크·글자·회전)",
      "시스템 트레이 상주: Ctrl+Shift+M으로 어디서든 열기/숨기기, 항상 위",
      "내 PC에만 저장하고 하루 한 번 백업. 계정과 로그인 없음",
      "여러 PC에서 같은 메모: 저장 폴더를 Dropbox·OneDrive로 옮기기",
      "보드 전체를 파일 하나로 내보내고, 다른 PC에서 가져오기",
      "밝게/어둡게 테마"
    ],
    message: "I made this because I wanted to use it myself. Use it as much as you like, and feel free to pass it on to others for free. If you see something to improve, just email me.",
    messageKo: "제가 쓰고 싶어서 만든 프로그램입니다. 맘껏 쓰시고, 무료 배포도 가능합니다. 개선점 있으면 편하게 이메일 주세요.",
    contact: "jinwook213@hnu.kr",
    req: "Windows 10 or 11 (64-bit) · The interface is in Korean",
    reqKo: "Windows 10 또는 11 (64비트) · 한국어 화면",
    download: "assets/files/MemoBoard_1.3.0_x64-setup.exe",
    downloadLabel: "Download for Windows", downloadLabelKo: "Windows용 내려받기",
    size: "1.3 MB",
    note: "The installer is not code-signed yet, so Windows may show a \"Windows protected your PC\" notice. Choose More info, then Run anyway.",
    noteKo: "설치 파일에 아직 코드 서명이 없어 \"Windows의 PC 보호\" 창이 뜰 수 있습니다. 추가 정보 → 실행을 누르면 설치됩니다.",
    icon: "assets/img/software/memo-board-icon.png",
    shot: "assets/img/software/memo-board.webp"
  },
  {
    id: "filee",
    external: true,
    name: "Filee",
    type: "File converter", typeKo: "파일 변환기",
    author: "Myeonggu Kim (KnifeLemon)",
    desc: "A free, open-source file converter you use by dragging. Hold Ctrl (Option on macOS) while dragging a file, and drop it on the format you want in the ring that opens at the cursor.",
    descKo: "드래그로 쓰는 무료 오픈소스 파일 변환기입니다. Ctrl(macOS는 Option)을 누른 채 파일을 끌면 커서 위치에 원형 메뉴가 열리고, 원하는 형식 위에 놓으면 변환됩니다.",
    features: [
      "Converts HWP and HWPX to PDF, DOCX and more without Hancom Office or Microsoft Office",
      "Merges, splits and compresses PDFs, and converts them to DOCX, HWPX or images",
      "Converts between Shapefile, GeoJSON, KML and GPX, and between DWG and DXF",
      "Converts several files at once",
      "Converts on your own PC without uploading files, and saves the result next to the original",
      "Some formats, such as video, audio and older Office files, need an extra engine that is downloaded only when required"
    ],
    featuresKo: [
      "한컴오피스나 MS 오피스 없이 HWP·HWPX를 PDF, DOCX 등으로 변환",
      "PDF 합치기·나누기·압축, DOCX·HWPX·이미지로 변환",
      "Shapefile·GeoJSON·KML·GPX 상호 변환, DWG·DXF 상호 변환",
      "여러 파일을 한 번에 변환",
      "파일을 업로드하지 않고 내 PC에서 변환하며, 결과는 원본 옆에 저장",
      "동영상·오디오, 구형 오피스 파일 등 일부 형식은 추가 엔진이 필요하며, 필요할 때만 내려받음"
    ],
    source: {
      url: "https://github.com/KnifeLemon/Filee", label: "github.com/KnifeLemon/Filee",
      license: "MIT License", licenseUrl: "https://github.com/KnifeLemon/Filee/blob/main/LICENSE",
      copyright: "© 2026 Myeonggu Kim (KnifeLemon) and Filee contributors"
    },
    req: "Windows 10 or 11 · Linux (Ubuntu 22.04 or later) · macOS 13 or later (preview)",
    reqKo: "Windows 10·11 · Linux(Ubuntu 22.04 이상) · macOS 13 이상(미리보기)",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/KnifeLemon/Filee/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/KnifeLemon/Filee#readme", urlKo: "https://github.com/KnifeLemon/Filee/blob/main/docs/readme/README.ko.md" }
    ],
    icon: "assets/img/software/filee-icon.png",
    shot: "assets/img/software/filee.webp", shotKo: "assets/img/software/filee-ko.webp"
  },
  {
    id: "recordly",
    external: true,
    name: "Recordly",
    type: "Screen recorder", typeKo: "화면 녹화",
    author: "Young Yu Chen (webadderall)",
    desc: "A screen recorder that finishes the editing for you. It zooms in where the cursor is working and smooths the cursor movement, which suits software tutorials and lecture clips.",
    descKo: "화면을 녹화하면 편집까지 자동으로 해 주는 프로그램입니다. 커서가 움직이는 곳을 따라 확대하고 커서 움직임을 부드럽게 다듬어, 프로그램 사용법이나 강의 영상을 만들 때 알맞습니다.",
    features: [
      "Records the whole display, one window or a selected area, with webcam, microphone and system audio",
      "Timeline editing: trim, change speed, add text and arrows, blur part of the screen",
      "Makes captions on your own PC",
      "Saves as MP4 or GIF"
    ],
    featuresKo: [
      "전체 화면, 창 하나, 선택 영역 녹화. 웹캠·마이크·시스템 소리 포함 가능",
      "타임라인 편집: 자르기, 속도 조절, 글자·화살표 넣기, 일부 흐리게 하기",
      "내 PC에서 자막 자동 생성",
      "MP4, GIF로 저장"
    ],
    source: {
      url: "https://github.com/webadderallorg/Recordly", label: "github.com/webadderallorg/Recordly",
      license: "AGPL-3.0 (source code)", licenseKo: "AGPL-3.0(소스 코드)", licenseUrl: "https://github.com/webadderallorg/Recordly/blob/HEAD/LICENSE.md"
    },
    req: "Windows · macOS · Linux · Korean interface available",
    reqKo: "Windows · macOS · Linux · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/webadderallorg/Recordly/releases/latest" },
      { label: "User guide", labelKo: "설명서(영어)", url: "https://github.com/webadderallorg/Recordly#readme" }
    ],
    note: "The official download is free for personal use only. Its maker requires a paid plan for commercial use, so check the terms before using it for work.",
    noteKo: "공식 배포판은 개인 용도로만 무료입니다. 상업적 이용에는 유료 구독이 필요하다고 제작자가 밝히고 있으니, 업무에 쓰기 전에 이용 조건을 확인하세요.",
    icon: "assets/img/software/recordly-icon.png",
    shot: "assets/img/software/recordly.webp"
  },
  {
    id: "concat",
    external: true,
    name: "Concat",
    type: "Video editor", typeKo: "영상 편집기",
    author: "Jareer Abdullah (jub0t)",
    desc: "A free video editor for cutting, captions and export, with no watermark, account or subscription.",
    descKo: "자르기, 자막, 내보내기를 갖춘 무료 영상 편집기입니다. 워터마크, 계정, 구독이 없습니다.",
    features: [
      "Multi-track editing with keyframes, transitions, effects and titles",
      "Automatic captions, voice isolation and background removal, all run on your own PC",
      "Exports H.264, HEVC and AV1, up to 4K at 60 fps"
    ],
    featuresKo: [
      "멀티트랙 편집, 키프레임, 전환, 효과, 타이틀",
      "자동 자막, 음성 분리, 배경 제거를 모두 내 PC에서 처리",
      "H.264, HEVC, AV1로 최대 4K 60 fps 내보내기"
    ],
    source: {
      url: "https://github.com/jub0t/Concat", label: "github.com/jub0t/Concat",
      license: "AGPL-3.0-or-later", licenseUrl: "https://github.com/jub0t/Concat/blob/HEAD/LICENSE",
      copyright: "© 2026 Jareer Abdullah"
    },
    req: "Windows (x64) · macOS · Linux · Android · Korean interface available",
    reqKo: "Windows(x64) · macOS · Linux · Android · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/jub0t/Concat/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/jub0t/Concat#readme", urlKo: "https://github.com/jub0t/Concat/blob/HEAD/docs/README.ko.md" }
    ],
    note: "Still in beta. Official builds come only from concatapp.com and GitHub; the maker warns that any copy that costs money or shows ads is not genuine.",
    noteKo: "아직 베타 버전입니다. 공식 배포처는 concatapp.com과 GitHub뿐이며, 돈을 받거나 광고가 나오는 사본은 정품이 아니라고 제작자가 안내합니다.",
    icon: "assets/img/software/concat-icon.png",
    shot: "assets/img/software/concat.webp"
  },
  {
    id: "argus",
    external: true,
    name: "Argus",
    type: "Task manager", typeKo: "작업 관리자",
    author: "Ray-lea and Argus contributors",
    desc: "A task manager for Windows that shows CPU, memory, disk, network and GPU use for each program.",
    descKo: "프로그램별 CPU, 메모리, 디스크, 네트워크, GPU 사용량을 보여 주는 Windows용 작업 관리자입니다.",
    features: [
      "Drop a file or folder on the window to find which program is using it, for example when it can't be deleted",
      "Keeps 30 days of history by default, so you can see what was busy at a past moment",
      "Shows power use and disk health (SMART); CPU temperature needs an optional sensor driver"
    ],
    featuresKo: [
      "파일이나 폴더를 창에 끌어다 놓으면 사용 중인 프로그램을 찾아 줌(\"사용 중이라 삭제 불가\"일 때 유용)",
      "사용 기록을 기본 30일 보관해, 지난 시점에 무엇이 바빴는지 확인",
      "소비 전력과 디스크 상태(SMART) 표시. CPU 온도는 선택 사항인 센서 드라이버 필요"
    ],
    source: {
      url: "https://github.com/Ray-lea/Argus", label: "github.com/Ray-lea/Argus",
      license: "AGPL-3.0-or-later", licenseUrl: "https://github.com/Ray-lea/Argus/blob/HEAD/LICENSE",
      copyright: "© 2026 Argus contributors"
    },
    req: "Windows 10 (22H2) or 11, x64 or ARM64 · Korean interface available",
    reqKo: "Windows 10(22H2)·11, x64·ARM64 · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/Ray-lea/Argus/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/Ray-lea/Argus/blob/HEAD/readme/README.en.md", urlKo: "https://github.com/Ray-lea/Argus/blob/HEAD/readme/README.ko.md" }
    ],
    icon: "assets/img/software/argus-icon.svg",
    shot: "assets/img/software/argus.webp"
  },
  {
    id: "arke",
    external: true,
    name: "Arke",
    type: "File explorer", typeKo: "파일 탐색기",
    author: "Koimsurai",
    desc: "A fast file explorer for Windows that keeps responding even with very large folders or a slow network drive.",
    descKo: "파일이 아주 많은 폴더나 느린 네트워크 드라이브에서도 멈추지 않는 것을 목표로 만든 빠른 Windows용 파일 탐색기입니다.",
    features: [
      "Runs as a single exe without installation; an installer is also available",
      "Tabs, split view, and side-by-side folder comparison",
      "Searches file names across the whole PC",
      "Previews images, PDF, Office files and code with the Space key"
    ],
    featuresKo: [
      "설치 없이 exe 파일 하나로 실행. 설치 프로그램도 제공",
      "탭, 분할 보기, 두 폴더 내용 비교",
      "PC 전체에서 파일 이름 검색",
      "Space 키로 이미지, PDF, Office 문서, 코드 미리 보기"
    ],
    source: {
      url: "https://github.com/Koimsurai/Arke", label: "github.com/Koimsurai/Arke",
      license: "AGPL-3.0-only", licenseUrl: "https://github.com/Koimsurai/Arke/blob/HEAD/LICENSE",
      copyright: "© 2026 Koimsurai"
    },
    req: "Windows 10 (version 1809 or later) or 11 · Linux (preview) · Korean interface available",
    reqKo: "Windows 10(버전 1809 이상)·11 · Linux(미리 보기) · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/Koimsurai/Arke/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/Koimsurai/Arke#readme", urlKo: "https://github.com/Koimsurai/Arke/blob/HEAD/README.ko.md" }
    ],
    note: "The maker warns that imitation sites such as arke-explorer.com distribute malware. Download only from the official GitHub page. The program is not code-signed, so Windows may show a warning.",
    noteKo: "arke-explorer.com 같은 사칭 사이트가 악성 코드를 배포한다고 제작자가 경고합니다. 반드시 공식 GitHub에서만 받으세요. 코드 서명이 없어 Windows 경고가 뜰 수 있습니다.",
    icon: "assets/img/software/arke-icon.svg",
    shot: "assets/img/software/arke.webp"
  },
  {
    id: "deskbox",
    external: true,
    name: "DeskBox",
    type: "Desktop organizer", typeKo: "바탕화면 정리",
    author: "Tianyu Zhu",
    desc: "Sorts desktop icons into boxes and adds small widgets to the Windows desktop. An open-source alternative to Stardock Fences.",
    descKo: "바탕화면 아이콘을 칸으로 나눠 정리하고 작은 위젯을 붙여 주는 프로그램입니다. 유료 프로그램 Fences(Stardock)를 대신할 수 있는 오픈소스입니다.",
    features: [
      "File boxes linked to ordinary folders",
      "Clipboard history, quick notes and to-do lists",
      "Weather, date and music widgets",
      "Works without an account and keeps your data on your own PC"
    ],
    featuresKo: [
      "일반 폴더와 연결되는 파일 칸",
      "클립보드 기록, 빠른 메모, 할 일 목록",
      "날씨, 날짜, 음악 위젯",
      "계정 없이 쓰고 데이터는 내 PC에 저장"
    ],
    source: {
      url: "https://github.com/Tianyu199509/DeskBox", label: "github.com/Tianyu199509/DeskBox",
      license: "GPL-3.0-only", licenseUrl: "https://github.com/Tianyu199509/DeskBox/blob/HEAD/LICENSING.md",
      copyright: "© 2026 Tianyu Zhu"
    },
    req: "Windows 10 (version 2004 or later) or 11, x64 or ARM64 · Korean interface available",
    reqKo: "Windows 10(버전 2004 이상)·11, x64·ARM64 · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/Tianyu199509/DeskBox/releases/latest" },
      { label: "User guide", labelKo: "설명서(영어)", url: "https://github.com/Tianyu199509/DeskBox#readme" }
    ],
    note: "Also on the Microsoft Store. The maker offers the installer on GitHub free of charge for personal and workplace use.",
    noteKo: "Microsoft Store에도 있습니다. GitHub의 설치 파일은 개인 용도와 직장 내 사용 모두 무료라고 제작자가 밝히고 있습니다.",
    icon: "assets/img/software/deskbox-icon.png",
    shot: "assets/img/software/deskbox.webp"
  },
  {
    id: "openlogi",
    external: true,
    name: "OpenLogi",
    type: "Mouse and keyboard settings", typeKo: "마우스·키보드 설정",
    author: "AprilNEA",
    desc: "Sets up Logitech mice, keyboards and webcams without the official Options+ app or a login.",
    descKo: "공식 프로그램인 Options+나 로그인 없이 로지텍 마우스, 키보드, 웹캠을 설정하는 프로그램입니다.",
    features: [
      "Assign actions to mouse buttons and set DPI presets",
      "Different settings for each program",
      "Scroll wheel, keyboard backlight and webcam controls, depending on the device"
    ],
    featuresKo: [
      "마우스 버튼 기능 지정, DPI 프리셋",
      "프로그램마다 다른 설정",
      "기기에 따라 스크롤 휠, 키보드 백라이트, 웹캠 조절"
    ],
    source: {
      url: "https://github.com/AprilNEA/OpenLogi", label: "github.com/AprilNEA/OpenLogi",
      license: "MIT or Apache-2.0", licenseKo: "MIT 또는 Apache-2.0", licenseUrl: "https://github.com/AprilNEA/OpenLogi/blob/HEAD/README.md#license",
      copyright: "© 2026 AprilNEA"
    },
    req: "Windows (tested on Windows 11) · macOS 13 or later · Linux · Korean interface available",
    reqKo: "Windows(Windows 11에서 테스트됨) · macOS 13 이상 · Linux · 한국어 화면 지원",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/AprilNEA/OpenLogi/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/AprilNEA/OpenLogi#readme", urlKo: "https://github.com/AprilNEA/OpenLogi/blob/HEAD/docs/README.ko.md" }
    ],
    note: "Not a Logitech product, and still under development. Quit Logi Options+ before using it.",
    noteKo: "로지텍 공식 제품이 아니며 아직 개발 중입니다. 쓰기 전에 Logi Options+를 종료해야 합니다.",
    icon: "assets/img/software/openlogi-icon.png"
  },
  {
    id: "opengym",
    external: true,
    name: "openGym",
    type: "Workout log", typeKo: "운동 기록 앱",
    author: "Duarte Santos",
    desc: "A workout log for the phone with no ads or subscription. It shows on a body map which muscles you trained.",
    descKo: "광고와 구독이 없는 휴대폰용 운동 기록 앱입니다. 어느 근육을 썼는지 몸 지도로 보여 줍니다.",
    features: [
      "Over 5,600 exercises with animated demonstrations",
      "Weekly routines, rest timer and progress charts",
      "Imports records from Strong, Hevy and FitNotes",
      "Works on the phone alone without an account, or with your own server"
    ],
    featuresKo: [
      "동작 애니메이션이 있는 운동 5,600개 이상",
      "주간 루틴, 휴식 타이머, 변화 그래프",
      "Strong, Hevy, FitNotes 기록 가져오기",
      "계정 없이 휴대폰에서만 쓰거나, 직접 운영하는 서버와 연결"
    ],
    source: {
      url: "https://github.com/DuarteSantos8/openGym", label: "github.com/DuarteSantos8/openGym",
      license: "AGPL-3.0", licenseUrl: "https://github.com/DuarteSantos8/openGym/blob/HEAD/LICENSE",
      copyright: "© 2026 Duarte Santos"
    },
    req: "iPhone, iPad and Apple Watch (App Store) · Android (APK file) · Korean interface available",
    reqKo: "iPhone·iPad·Apple Watch(App Store) · Android(APK 파일) · 한국어 화면 지원",
    links: [
      { label: "Android APK (GitHub)", labelKo: "Android APK(GitHub)", url: "https://github.com/DuarteSantos8/openGym/releases/latest" },
      { label: "App Store", labelKo: "App Store", url: "https://apps.apple.com/app/id6822275400" },
      { label: "User guide", labelKo: "설명서(영어)", url: "https://github.com/DuarteSantos8/openGym#readme" }
    ],
    icon: "assets/img/software/opengym-icon.png",
    shot: "assets/img/software/opengym.webp"
  },
  {
    id: "phonebox",
    external: true,
    name: "PhoneBox",
    type: "Phone as a PC panel", typeKo: "휴대폰을 PC 패널로",
    author: "Ersin KOÇ",
    desc: "Turns an unused Android phone into a small touch panel beside your computer, over USB or Wi-Fi.",
    descKo: "쓰지 않는 안드로이드 휴대폰을 PC 옆에 두는 작은 터치 패널로 바꿔 줍니다. USB나 Wi-Fi로 연결합니다.",
    features: [
      "Shows CPU, GPU, memory and network use",
      "Music control, clock, weather, calendar and notes",
      "Shortcut buttons and macros",
      "More than 160 widgets, arranged in a visual editor"
    ],
    featuresKo: [
      "CPU, GPU, 메모리, 네트워크 상태 표시",
      "음악 조작, 시계, 날씨, 일정, 메모",
      "바로가기 버튼과 매크로",
      "160개가 넘는 위젯을 편집기에서 배치"
    ],
    source: {
      url: "https://github.com/ersinkoc/phonebox", label: "github.com/ersinkoc/phonebox",
      license: "MIT License", licenseUrl: "https://github.com/ersinkoc/phonebox/blob/HEAD/LICENSE",
      copyright: "© 2026 Ersin KOÇ"
    },
    req: "Android 5 or later (6 or later recommended) + Windows 10/11, macOS or Linux",
    reqKo: "Android 5 이상(6 이상 권장) + Windows 10·11, macOS 또는 Linux",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/ersinkoc/phonebox/releases/latest" },
      { label: "User guide", labelKo: "한국어 설명서", url: "https://github.com/ersinkoc/phonebox#readme", urlKo: "https://github.com/ersinkoc/phonebox/blob/HEAD/docs/README.ko.md" }
    ],
    note: "The PC part is installed by pasting one command into PowerShell or a terminal; see the guide. The maker warns that an imitation site has served a modified copy, so use only the official GitHub page.",
    noteKo: "PC 쪽은 PowerShell이나 터미널에 명령어 한 줄을 붙여 넣어 설치합니다(설명서 참고). 변조된 사본을 배포한 사칭 사이트가 있었다고 제작자가 경고하니, 공식 GitHub에서만 받으세요.",
    icon: "assets/img/software/phonebox-icon.png",
    shot: "assets/img/software/phonebox.webp"
  },
  {
    id: "opendisplay",
    external: true,
    name: "OpenDisplay",
    type: "Second monitor", typeKo: "보조 모니터",
    author: "Philip Poloczek (peetzweg)",
    desc: "Uses an iPhone, iPad, Android device or spare Mac as a second monitor for your Mac, over USB or Wi-Fi.",
    descKo: "아이폰, 아이패드, 안드로이드 기기, 남는 맥을 맥의 보조 모니터로 쓰게 해 줍니다. USB나 Wi-Fi로 연결합니다.",
    features: [
      "Extends the desktop, or mirrors it",
      "Tap, drag and scroll on the device's screen",
      "No account; the screen is sent directly between your devices"
    ],
    featuresKo: [
      "화면 확장 또는 복제",
      "기기 화면을 눌러 클릭, 끌기, 스크롤",
      "계정이 없고 화면은 기기 사이에서만 직접 전송"
    ],
    source: {
      url: "https://github.com/peetzweg/opendisplay", label: "github.com/peetzweg/opendisplay",
      license: "GPL-3.0", licenseUrl: "https://github.com/peetzweg/opendisplay/blob/HEAD/LICENSE",
      copyright: "© 2026 Philip Poloczek"
    },
    req: "macOS 14 or later · Windows 10/11 and Linux versions also available (Windows is in beta)",
    reqKo: "macOS 14 이상 · Windows 10·11과 Linux용도 있음(Windows용은 베타)",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/peetzweg/opendisplay/releases/latest" },
      { label: "User guide", labelKo: "설명서(영어)", url: "https://github.com/peetzweg/opendisplay#readme" }
    ],
    note: "A charge-only USB cable does not work; use a data cable.",
    noteKo: "충전 전용 USB 케이블로는 연결되지 않으니 데이터 케이블을 쓰세요.",
    icon: "assets/img/software/opendisplay-icon.png",
    shot: "assets/img/software/opendisplay.webp"
  },
  {
    id: "puremac",
    external: true,
    name: "PureMac",
    type: "Mac cleaner", typeKo: "맥 정리",
    author: "momenbasel and PureMac contributors",
    desc: "Clears caches, removes apps with their leftover files and finds duplicate files on a Mac. No subscription.",
    descKo: "맥의 캐시를 정리하고, 앱을 남은 파일까지 함께 지우고, 중복 파일을 찾아 줍니다. 구독이 없습니다.",
    features: [
      "Shows what will be removed so you can review it first",
      "Finds files left behind by apps you already deleted",
      "Shows what takes up the most disk space"
    ],
    featuresKo: [
      "지울 항목을 먼저 보여 주어 확인 후 정리",
      "이미 지운 앱이 남긴 파일 찾기",
      "디스크를 많이 차지하는 항목 표시"
    ],
    source: {
      url: "https://github.com/momenbasel/PureMac", label: "github.com/momenbasel/PureMac",
      license: "MIT License", licenseUrl: "https://github.com/momenbasel/PureMac/blob/HEAD/LICENSE",
      copyright: "© 2026 PureMac Contributors"
    },
    req: "macOS 13 or later · No Korean interface",
    reqKo: "macOS 13 이상 · 한국어 화면 없음",
    links: [
      { label: "Download from GitHub", labelKo: "GitHub에서 내려받기", url: "https://github.com/momenbasel/PureMac/releases/latest" },
      { label: "User guide", labelKo: "설명서(영어)", url: "https://github.com/momenbasel/PureMac#readme" }
    ],
    note: "Some cleanup deletes files permanently instead of moving them to the Trash. Check the list before you confirm.",
    noteKo: "일부 정리는 휴지통을 거치지 않고 바로 지워집니다. 목록을 확인한 뒤 실행하세요.",
    icon: "assets/img/software/puremac-icon.png",
    shot: "assets/img/software/puremac.webp"
  }
];
