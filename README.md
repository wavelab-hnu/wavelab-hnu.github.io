# WAVE Lab 홈페이지

한남대학교 건설환경공학과 지능형 수자원 연구실 (WAVE Lab: Water Analytics for Variability with Earth Observation)

## 내용 수정하기

대부분의 내용은 **`assets/js/data.js`** 한 파일에서 고칩니다.

| 바꾸고 싶은 것 | 위치 |
|---|---|
| 구성원 추가 | `data.js` → `MEMBERS` (예시 줄의 `//` 지우고 채우기) |
| 논문 추가 | `data.js` → `PUBS` 맨 위에 한 줄 추가 (`featured: true` 넣으면 홈에도 표시) |
| 뉴스 추가 | `data.js` → `NEWS` 맨 위에 추가 |
| 과제 추가 | `data.js` → `PROJECTS` |
| 연구실 호수 | `data.js` → `LAB.office` |
| Links 탭 사이트 링크 | `data.js` → `LINKS` (해당 섹션 `items`에 한 줄 추가) |
| Links의 공개 자료 탭 | `assets/js/open-data.js` → `OPEN_DATA` (아래 "공개 자료 탭" 참고) |
| Software 탭 프로그램 | `data.js` → `SOFTWARE` (아래 "Software 탭" 참고) |
| 연구 분야 설명 | `research.html` |
| 교수 약력 | `people.html` |

사진은 `assets/img/people/` 폴더에 넣고 경로를 `photo: "assets/img/people/파일명.jpg"`처럼 적으면 됩니다.

## 한국어 버전 (English | 한국어)

기본은 영어이고, 오른쪽 위 **English | 한국어**를 누르면 같은 페이지가 한국어로 바뀝니다(선택은 브라우저에 기억됨).
주소 뒤에 `?lang=ko`를 붙이면 바로 한국어로 열립니다(예: `https://wavelab-hnu.github.io/?lang=ko`).

- 페이지 글: 영어 태그에 `data-ko="한국어"`를 붙이면 한국어 모드에서 그 글로 바뀝니다.
  한쪽 언어에서만 보일 문단은 `data-only="en"` / `data-only="ko"`를 붙입니다.
- `data.js`: 항목에 `textKo`, `titleKo`, `nameKo`, `descKo`, `roleKo` 처럼 이름 뒤에 `Ko`를 붙인 칸을 추가하면 한국어 모드에서 그 값을 씁니다(없으면 영어 그대로).
- 논문 제목(뉴스 포함)·논문 요약(Study)은 영어 그대로 둡니다. 뉴스의 `textKo`에도 논문 제목은 영어 원제로 적습니다.

## 미니게임 랭킹 (Fun Zone 탭)

`play.html`의 Make It Rain 게임(구 Rain 10, 물방울 170개) 랭킹은 Supabase 프로젝트 `wavelab`의 `rain10_scores` 표에 저장됩니다.
방문자는 기록을 **보기·추가**만 할 수 있고, 수정·삭제는 Supabase 화면(Table Editor)에서만 가능합니다.
이상한 기록은 Supabase → Table Editor → `rain10_scores`에서 해당 줄을 지우면 됩니다.

게임 배경음악과 효과음은 모두 이 게임용으로 새로 만든 것이며, 음악 파일 없이 `play.html` 코드가 직접 연주합니다(8비트 오락실 스타일).
멜로디는 `play.html`의 `BARS` 목록(한 마디에 8칸: 음 이름, `-` 늘이기, `.` 쉼표)에서 고칠 수 있습니다.

### 물순환 매치 (`play-match.html`)

수문순환(물순환) 요소(비·눈·구름·증발·증산·지하수)를 3개 이상 맞추는 단계형 퍼즐(8단계)입니다. 단계별 별·최고 점수는 방문자 브라우저(localStorage `wcm-progress`)에만 저장됩니다.
순위(오늘의 순위·전체 순위, 각 Top 5)는 Supabase `water_match_scores` 표에 저장됩니다. 처음 한 번 `supabase/water_match_scores.sql`을 SQL Editor에서 실행해야 합니다. 순위 점수는 깬 단계별 최고 점수의 합이고, 같은 닉네임은 가장 높은 기록 하나만 보입니다.
단계 목표·이동 횟수·별 기준 점수는 `play-match.html`의 `LEVELS` 목록에서 고칩니다. `pave`는 8×8 포장면 배치(`.` 없음, `1`·`2` 겹 수)입니다.

### 볼링 조준판 (`play-bowling.html`)

맞힐 핀을 고르면 어드레스와 목표점을 알려 주고, 3D 레인에서 직접 던져 보는 시뮬레이션입니다(하우스볼 직구, 오른손잡이 기준). 조준 연습에는 저장하는 기록이 없습니다.
위쪽 **게임 하기**를 누르면 10프레임 볼링 게임이 됩니다(혼자, 컴퓨터와 대결, 둘이서). `play-bowling.html?mode=game`으로 바로 열 수 있고, 최고 점수는 방문자 브라우저(localStorage `bowl-best`)에만 저장됩니다.
게임 진행·화살표 속도·힘 구간·컴퓨터 실력은 `game.js` 위쪽 숫자와 `botPlan`, 점수 계산은 `score.js`, 조명 아치·종이 꽃가루·공 꼬리·벽 글자 같은 화면 효과는 `fx.js`, 프레임에 따라 바뀌는 색 네 벌(`THEMES`)과 홀·재질·바닥 반사·속도 흐림은 `realism.js`에 있습니다. 배경음악은 `music.js`가 브라우저에서 직접 만들어 냅니다(이 사이트용으로 새로 쓴 곡이라 음원 파일과 저작권 표시가 필요 없음). 음은 `CHORDS`·`LEADS`, 곡 순서는 `SONG`, 악기별 음량은 `LEVELS`에서 고칩니다. 느린 기기에서는 효과가 단계별로 자동으로 줄고, 주소에 `&fx=high`를 붙이면 항상 최고 화질입니다. `node tools/bowling_check.mjs --bot`은 컴퓨터의 평균 실력도 보여 줍니다.
핀별 보드 위치·추천 경로·계산식은 `assets/js/bowling/aim.js`, 공 속도·무게와 핀 물리는 `sim.js`, 화면은 `scene.js`, 조작은 `main.js`에서 고칩니다.
값을 바꾼 뒤 `node tools/bowling_check.mjs`를 실행하면 모든 추천 경로를 같은 물리로 던져 목표 핀을 맞히는지 확인합니다.
3D(three.js)와 물리(Rapier) 라이브러리는 `assets/vendor/bowling/`에 라이선스와 함께 들어 있습니다.

## Study 탭 (논문 노트와 기본 개념)

`study.html`은 `assets/data/study.json`의 글을 게시판 형태로 보여줍니다(그림은 `assets/img/study/`).
매일 자동으로 논문 한 편을 골라 요약해 올리며, 절차는 `tools/STUDY_ROUTINE.md`에 있습니다.
그림을 쓸 수 있도록 CC BY / CC BY-SA 오픈액세스 논문만 고르고, 그림 아래에 출처를 표시합니다.
글을 지우려면 `study.json`에서 해당 항목을, `assets/img/study/`에서 같은 이름의 그림을 지우면 됩니다.
수정 후 `python tools/study_tool.py check`로 형식을 확인할 수 있습니다.

Study 안의 **Our Papers** 탭(`study.html#our`)은 연구실 논문(국제 31편 + 국내 15편) 요약이며 `assets/data/our-papers.json`에 있습니다.
같은 형식이고(`id`는 `our-`로 시작, `date` 없음), 그림은 `assets/img/study/our-*.webp`입니다.
CC 논문은 라이선스대로, 구독형 논문은 저자 재사용 권한으로 저자 PDF에서 잘라 넣고 출판사 저작권을 표시했습니다.
새 논문이 나오면 같은 형식으로 항목을 추가하면 됩니다(자동 일일 작업은 이 파일을 건드리지 않습니다).

Study 탭 순서는 **Our Papers**(첫 화면, `study.html`) → **Daily Papers**(`study.html#daily`) → **Fundamentals**(`study.html#basics`)입니다.

**Fundamentals** 탭은 기본 개념 노트이며 `assets/data/basics.json`에 있습니다(그림은 `assets/img/basics/*.svg`, 직접 그린 그림).
`courses`에 과목과 전체 목차(`outline`)가, `notes`에 작성된 노트가 들어 있고, 목차 중 아직 노트가 없는 단원은 "Coming up"으로 표시됩니다.
노트 본문에서 `$...$`는 수식(KaTeX), `**...**`는 굵은 글씨입니다. 새 노트는 같은 형식으로 `notes`에 추가하면 됩니다(`id`는 `hyd-06-…`처럼 과목 3글자-단원 번호-이름).

## 공개 자료 탭 (Links 메뉴 안, 공개 수문·기상 자료 모음)

Links 메뉴는 **유용한 링크**(`links.html`)와 **공개 자료**(`data.html`) 두 탭으로 되어 있습니다.
`data.html`은 `assets/js/open-data.js`의 `OPEN_DATA` 목록을 분류별 표로 보여 줍니다. 자료 파일은 올리지 않고 공식 제공처로 연결만 합니다.
자료를 추가하려면 같은 형식으로 한 항목을 넣습니다(칸 설명은 파일 맨 위). 제원은 제공 기관 문서에서 확인한 것만 적고, 확인하지 못한 칸은 비워 둡니다.
목록을 다시 점검하면 `OPEN_DATA_CHECKED`의 시점을 고치고, `data.html`에서 `open-data.js?v=` 뒤 숫자를 바꿉니다. `data.html#flow`처럼 분류 id를 붙이면 그 분류만 열립니다.

## Software 탭 (직접 만든 프로그램, 추천 외부 프로그램)

`software.html`은 `data.js`의 `SOFTWARE` 목록을 카드로 보여 줍니다. 프로그램을 추가하거나 새 버전을 올리려면:

1. 설치 파일(exe, zip 등)을 `assets/files/`에 넣습니다. 웹에서 바로 실행되는 프로그램이면 `apps/<이름>/` 폴더에 넣습니다.
2. `data.js`의 `SOFTWARE`에서 항목을 추가하거나 고칩니다. `download`(내려받기 버튼)와 `url`(열기 버튼)은 둘 중 하나만 있어도 됩니다. `version`, `date`, `size`도 함께 고칩니다. `icon`(작은 아이콘)과 `shot`(화면 그림, `assets/img/software/`)은 선택입니다. `message`(만든 사람의 말, 카드에 상자로 표시)와 `contact`(그 뒤에 붙는 이메일)도 선택입니다.

외부 프로그램(예: Filee)은 설치 파일을 이 사이트에 올리지 않고 공식 배포 페이지로 연결합니다. `external: true`를 넣고, `links`에 버튼(`label`, `url`)을, `source`에 저장소 주소·라이선스·저작권 표시를 적으면 카드에 "출처" 상자가 나옵니다. 외부 링크는 다운로드 횟수를 세지 않습니다. `copyright`는 저장소에 저작권 표시가 없으면 뺍니다. 카드는 목록 순서대로 나오며, 직접 만든 프로그램을 앞에, 외부 프로그램을 뒤에 둡니다.

**다운로드 횟수:** 내려받기 버튼을 누른 횟수를 Supabase의 `software_downloads` 표에 세고, 파일 이름 옆에 "N downloads"로 보여 줍니다.
한 브라우저에서 프로그램마다 한 번만 세고(브라우저를 닫았다 열면 다시 셈), 내 컴퓨터에서 미리보기할 때는 세지 않습니다. 횟수가 0이거나 불러오지 못하면 표시하지 않습니다.
처음 한 번 `supabase/software_downloads.sql`을 Supabase → SQL Editor에서 실행해야 합니다. 새 프로그램을 추가하면 같은 `id`로 표에 한 줄을 넣습니다(`insert into software_downloads (id) values ('새-id');`).
횟수는 Supabase → Table Editor → `software_downloads`에서 보고 고칠 수 있습니다.

메모 보드(MemoBoard)의 소스는 비공개 저장소 `jinwook213/memo-board`에 있고, 이 사이트에는 GitHub Actions가 만든 설치 파일(`.exe`)만 올립니다.

## 방문자 수 (모든 페이지 하단)

같은 Supabase 프로젝트의 `site_visits` 표에 날짜별(한국 시간)로 저장됩니다.
한 사람이 브라우저를 켜둔 동안 여러 페이지를 봐도 1번만 셉니다. 내 컴퓨터에서 미리보기할 때는 세지 않습니다.
방문자는 `visit` 함수로 숫자를 올리고 읽기만 할 수 있습니다. 숫자를 고치려면 Table Editor → `site_visits`에서 수정합니다.
처음 설정에 쓴 SQL은 `supabase/site_visits.sql`에 있습니다.

## 게시물 조회수 (Study 탭)

우리 연구실 논문, 오늘의 논문, 기본 개념 노트의 조회수를 같은 Supabase 프로젝트의 `post_views` 표에 글 `id`별로 저장합니다.
목록에는 "조회" 칸(휴대폰에서는 날짜 옆), 글 화면에는 날짜 옆에 "조회 N"으로 보입니다. 0회도 그대로 표시하고, 불러오지 못하면 숨깁니다.
한 브라우저에서 글마다 한 번만 세고(브라우저를 닫았다 열면 다시 셈), 내 컴퓨터에서 미리보기할 때는 세지 않습니다.
새 글은 따로 등록할 필요 없이 처음 열릴 때 표에 자동으로 추가됩니다.
처음 한 번 `supabase/post_views.sql`을 Supabase → SQL Editor에서 실행해야 합니다. 숫자는 Table Editor → `post_views`에서 보고 고칠 수 있습니다.

## 미리보기

`index.html`을 더블클릭하면 브라우저에서 바로 열립니다.

## 공개하기 (GitHub Pages, 무료)

1. GitHub에서 새 저장소 만들기 (예: `wavelab`)
2. 이 폴더의 파일을 모두 업로드
3. Settings → Pages → Branch: `main` / `(root)` 선택 후 저장
4. 몇 분 뒤 `https://<아이디>.github.io/wavelab/` 에서 접속 가능
