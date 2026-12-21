# 후빌 크리스마스 3D 광장 & 미니게임

한국어 | [English](README.en.md)

브라우저에서 바로 즐기는 3D 크리스마스 광장과 3종 미니게임입니다.
[Kenney Holiday Kit](https://kenney.nl/assets/holiday-kit)의 3D 모델 99개와
[Kenney Fantasy Town Kit 2.0](https://kenney.nl/assets/fantasy-town-kit)의 3D 모델 167개,
총 **266개 Kenney `.glb` 모델**을 함께 담았고, `index.html`과 미니게임 페이지들이 `THREE.GLTFLoader`로 이 모델들을 불러와 겨울밤 광장과 마을을 구성합니다.

- **플레이 (GitHub Pages):** https://doooodo.github.io/whoville-christmas-3d/?v=1afeaf5
- **메인 파일:** [`index.html`](./index.html) — 파일 하나로 실행되며, Three.js r128과 Tailwind CSS를 CDN에서 불러옵니다.
- **미니게임 페이지:** [`stealth.html`](./stealth.html) · [`dodge.html`](./dodge.html) · [`stack.html`](./stack.html)

## 광장 구성

- **Kenney 3D `.glb` 모델** — Fantasy Town Kit 파츠로 조립한 동화풍 마을 건물 14채와 Holiday Kit 오두막·장식, 초대형 트리(`tree-decorated-snow.glb`), 가로등(`lantern.glb`), 눈사람, 순록과 썰매, 선물 상자, 풍차, 분수대, 가판대, 사탕지팡이 길, 호두까기 인형, 진저브레드 남매
- **플레이어 캐릭터 3종과 모션 4종** — 상단 `캐릭터` 버튼으로 **엘프 → 산타 → 그린치**를 즉시 전환하고, 왼쪽 모션 패널에서 **인사(👋) · 춤추기(💃) · 눕기(🛌) · 앉기(🪑)** 를 실행합니다. 캐릭터마다 팔다리 걷기 모션과 눈 위 발자국이 있습니다.
- **카메라 — 쿼터뷰 & 1인칭** — 드래그로 상하좌우 회전(로우앵글 ~ 하늘에서 내려다보기), 핀치·마우스 휠로 줌인·줌아웃을 하고, 상단 `👁️ 1인칭` 버튼으로 내 캐릭터 눈높이 시점과 쿼터뷰를 전환합니다. 메뉴의 `🎥 1인칭 시점 방향`에서 좌우·상하 조작을 반전할 수 있고, 시야를 가리는 건물과 나무는 자동으로 반투명하게 처리됩니다.
- **미니 크리스마스 기차** — 중앙 트리 둘레 원형 레일 위를 5량 편성(기관차 · 탄수차 · 선물 화차 · 통나무 화차 · 객차)이 하얀 증기를 내뿜으며 계속 순환 주행합니다.
- **겨울밤 연출과 밤하늘 이벤트** — 눈송이와 별빛, 창문의 따뜻한 불빛, 굴뚝 연기, 모닥불, 반짝이는 전구, GAME ZONE 아치 게이트가 있고, 눕기(🛌) 또는 하늘을 올려다보면 오로라 · 크리스마스 별자리 · 별똥별 · 산타 썰매가 나타납니다.
- **👥 실시간 광장 멀티플레이 & 💬 말풍선 채팅** — 같은 링크로 들어온 친구들이 3D 광장에 실시간으로 함께 나타납니다. 상단 `🟢 N명` 버튼으로 내 광장 닉네임(최대 12자)을 바꾸고, 지금 접속 중인 친구 목록과 거리(m)를 보며 `📍 옆으로 이동`으로 친구 옆에 순간이동할 수 있습니다. 우하단 `💬` 버튼에서는 빠른 채팅(👋 안녕! · 🎄 메리 크리스마스! · 📸 사진 찍자! · 🎮 게임 가자! · ❤️)이나 직접 입력(최대 36자)으로 머리 위 말풍선을 띄웁니다. 로그인 없이도(게스트) Google 로그인 후에도 이용할 수 있으며, 캐릭터 종류·위치·모션(인사·춤·눕기·앉기)·말풍선이 Firebase(Firestore)로 실시간 동기화됩니다.
- **⛲ 소원 분수대 & 🪵 나무 소원 게시판** — 분수대 가까이서 `F`(또는 안내 버튼)로 **로그인 없이 바로** 소원을 적어 하늘 불꽃놀이를 쏘아 올립니다. 옆 나무 게시판에서 모두의 소원을 구경하고 하트를 누르거나 하늘로 다시 쏠 수 있으며, 게시판·게임 랭킹·광장 친구 접속은 Firebase(Firestore) 실시간 동기화로 이어집니다. `🔑 로그인`(Google) 후 남긴 소원은 직접 삭제할 수 있습니다.
- **🔥 모닥불 · 🎪 가판대 · 💬 광장 친구들** — 모닥불에서 올해의 걱정거리를 태워 황금 별가루로 날려보내고(어디에도 저장되지 않음), 가판대 3채에서 **☕ 핫초코**(20초 이속 UP + 황금 발자국) · **🥠 포춘쿠키**(연말 운세) · **🎇 불꽃 스틱**(20초 미니 손불꽃)을 이용합니다. 루돌프 · 진저브레드 · 호두까기 병정 앞에서 `F`로 대화합니다.
- **📸 포토 모드** — 상단 `📸 포토` 버튼이나 `P` 키로 UI를 숨기고 3D 화면을 PNG로 저장합니다.
- **🎵 캐롤 BGM** — `audio/whoville-carol.mp3`를 광장과 미니게임이 공용으로 재생합니다. 첫 터치·클릭 후 자동 재생되고, 상단 메뉴의 `🎵 배경 음악`에서 켜고 끄며(설정 저장) 미니게임에서도 각각 토글할 수 있습니다.
- **🌐 한국어 · English** — 상단 메뉴에서 광장·미니게임 UI 언어를 전환합니다.
- **SEO 메타태그** — Open Graph · Twitter 카드 · JSON-LD 구조화 데이터를 포함합니다.

## 조작

| 입력 | 동작 |
| --- | --- |
| `WASD` / 방향키 / 모바일 조이스틱 | 이동 |
| 화면 드래그 | 시점 회전 (로우앵글 ~ 하늘에서 내려다보기) |
| 두 손가락 핀치 / 마우스 휠 | 줌인 · 줌아웃 |
| 상단 `👁️ 1인칭` 버튼 | 쿼터뷰 ↔ 1인칭 시점 전환 |
| 상단 `캐릭터` 버튼 | 엘프 · 산타 · 그린치 전환 |
| 상단 `🟢 N명` 버튼 | 실시간 접속 친구 목록 · 내 광장 닉네임 변경 · `📍 옆으로 이동` 순간이동 |
| 왼쪽 모션 패널 | 인사 · 춤추기 · 눕기 · 앉기 |
| `F` / `Space` (안내 버튼) | 분수대 소원 빌기 · 나무 게시판 · 모닥불 · 가판대 · NPC 대화 · 포털 입장 · 명예의 전당 키오스크 |
| 우하단 `💬` 버튼 | 머리 위 말풍선 채팅 (빠른 채팅 · 최대 36자 직접 입력) |
| 상단 `📸 포토` / `P` | 포토 모드 (UI 숨김 · 찰칵 저장 · `Esc`로 종료) |
| 상단 `⚙️ 메뉴` | Google 로그인, 언어(한국어/English), 배경 음악 토글, 1인칭 시점 방향(좌우·상하 반전), 포토 모드, 광장 가이드 |

## GAME ZONE 미니게임 (3종)

| 페이지 | 내용 |
| --- | --- |
| [`stealth.html`](./stealth.html) | 🌙 **겨울밤 항공 미로 잠입 대작전** — 산타 모드(선물 몰래 배달)와 그린치 모드(훔치기 + 썰매 정산), 5분 타임어택과 Lv.1~5 경보, 눈덩이 소리 유인(`E`), 살금살금(`Shift`) |
| [`dodge.html`](./dodge.html) | 🍪 **진저브레드 눈사태 런 3D** — 눈덩이·얼음구를 피하고 진저브레드·캔디케인·황금 별쿠키를 모으는 무한 가속 설원 런 |
| [`stack.html`](./stack.html) | 🎁 **선물 상자 하늘 쌓기 3D** — 타이밍 스태킹, 10층마다 황금 선물 상자(2배), 마을 → 구름 → 오로라 → 우주 |

각 미니게임은 광장의 GAME ZONE 포털로 들어갈 수 있고, 광장의 `🏆 명예의 전당` 키오스크에서 `F`로 세 게임의 실시간 TOP 랭킹을 한눈에 볼 수 있습니다.

## 로컬에서 실행

`.glb` 모델은 `file://`로 HTML을 바로 열면 브라우저 보안(CORS) 때문에 불러와지지 않습니다. 위 GitHub Pages 주소로 열거나, 저장소 폴더에서 아래처럼 로컬 서버를 띄워 확인하세요.

```bash
npm install
npm run dev   # http://localhost:3000
```

`server.js`(Express)는 로컬에서 `/api/models-bundle`(페이지별 `.glb` 묶음 전송), `/firebase-applet-config.json`, `/stealth` · `/dodge` · `/stack` 라우트를 제공합니다. GitHub Pages처럼 번들 API가 없는 정적 호스팅에서는 `/api/models-bundle` 요청이 404여도 개별 `.glb` 파일 로드로 자동 폴백해 정상 동작합니다.

## 파일 구조

```
.
├── index.html                    # 후빌 크리스마스 광장 3D (GitHub Pages 메인 페이지)
├── stealth.html                  # 미니게임 1 · 겨울밤 항공 미로 잠입 대작전
├── dodge.html                    # 미니게임 2 · 진저브레드 눈사태 런 3D
├── stack.html                    # 미니게임 3 · 선물 상자 하늘 쌓기 3D
├── server.js                     # 로컬 확인용 Express 서버 (npm run dev)
├── package.json
├── firebase-applet-config.json   # Firebase(Google 로그인 · 실시간 소원 게시판/랭킹 · 광장 프레즌스/채팅) 설정
├── firebase-blueprint.json       # Firestore 데이터 모델 정의 (소원 · 랭킹 · 광장 프레즌스)
├── firestore.rules               # Firestore 보안 규칙
├── audio/
│   └── whoville-carol.mp3        # 광장 · 미니게임 공용 캐롤 BGM
├── models/                       # Kenney Holiday Kit 2.0 GLB 모델 99개 (크리스마스 · 겨울)
│   ├── *.glb                     #   (+ 캐릭터 모델 santa.glb · grinch.glb 2개)
│   ├── Textures/colormap.png     # Kenney 모델 공용 텍스처
│   ├── LICENSE-Kenney.txt        # Kenney 라이선스 전문
│   └── fantasy-town/             # Kenney Fantasy Town Kit 2.0 GLB 모델 167개 (중세 판타지 마을)
│       ├── *.glb
│       ├── Textures/colormap.png # 판타지 타운 공용 텍스처
│       └── LICENSE-Kenney.txt
├── README.md                     # 한국어 README
└── README.en.md                  # English README
```

## `models/` 폴더 사용법

`models/`의 모든 `.glb` 파일은 Three.js의 `GLTFLoader`로 바로 불러올 수 있습니다. `index.html`과 미니게임 페이지들도 같은 방식으로 모델을 불러오고, 같은 모델을 여러 곳에 놓을 때는 한 번 불러온 원본을 `clone()` 해서 재사용합니다.

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('./models/tree-decorated-snow.glb', (gltf) => {
  scene.add(gltf.scene);
});

// Fantasy Town Kit 모델은 models/fantasy-town/ 아래에 있습니다.
loader.load('./models/fantasy-town/windmill.glb', (gltf) => {
  scene.add(gltf.scene);
});
```

### Holiday Kit 모델 (99개 · `models/`)

| 종류 | 파일 예시 |
| --- | --- |
| 크리스마스 트리 | `tree.glb`, `tree-snow-a.glb`, `tree-decorated.glb`, `tree-decorated-snow.glb` |
| 오두막 · 통나무집 파츠 | `cabin-wall.glb`, `cabin-roof.glb`, `cabin-door-rotate.glb`, `cabin-window-a.glb` 등 `cabin-*.glb` |
| 기차 · 레일 | `train-locomotive.glb`, `train-tender.glb`, `train-wagon.glb`, `train-wagon-flat.glb`, `train-wagon-logs.glb`, `trainset-rail-detailed-straight.glb` 등 |
| 선물 상자 | `present-a-cube.glb`, `present-b-round.glb` 등 `present-*.glb` |
| 장식 · 소품 | `snowman.glb`, `reindeer.glb`, `sled.glb`, `nutcracker.glb`, `wreath.glb`, `candy-cane-red.glb`, `gingerbread-man.glb`, `lantern.glb` |
| 눈 · 바닥 타일 | `snow-pile.glb`, `snow-flat.glb`, `floor-wood-snow.glb`, `floor-stone.glb` |
| 기타 기념일 소품 | `hanukkah-menorah.glb`, `kwanzaa-kinara.glb`, `festivus-pole.glb` |

### Fantasy Town Kit 2.0 모델 (167개 · `models/fantasy-town/`)

| 종류 | 파일 예시 |
| --- | --- |
| 성벽 · 집 벽 파츠 | `wall.glb`, `wall-door.glb`, `wall-window-shutters.glb`, `wall-wood.glb`, `wall-arch.glb`, `wall-corner.glb` 등 `wall-*.glb` |
| 지붕 파츠 | `roof.glb`, `roof-gable.glb`, `roof-point.glb`, `roof-window.glb`, `roof-corner.glb` 등 `roof-*.glb` |
| 계단 | `stairs-stone.glb`, `stairs-wood.glb`, `stairs-full.glb` 등 `stairs-*.glb` |
| 길 · 광장 바닥 | `road.glb`, `road-bend.glb`, `road-corner.glb`, `road-curb.glb` 등 `road-*.glb` |
| 분수대 | `fountain-round.glb`, `fountain-square.glb`, `fountain-center.glb` 등 `fountain-*.glb` |
| 건물 · 구조물 | `windmill.glb`, `watermill.glb`, `watermill-wide.glb`, `wheel.glb`, `cart.glb`, `cart-high.glb` |
| 시장 · 소품 | `stall.glb`, `stall-red.glb`, `stall-green.glb`, `stall-bench.glb`, `banner-red.glb`, `banner-green.glb`, `lantern.glb`, `planks.glb`, `fence.glb`, `fence-gate.glb` |
| 자연 | `tree.glb`, `tree-high.glb`, `tree-crooked.glb`, `hedge.glb`, `rock-large.glb`, `rock-small.glb` |

> 참고: `index.html`과 미니게임 페이지들은 `models/`의 `.glb`를 `THREE.GLTFLoader`로 직접 불러와 장면을 구성합니다. 로컬 `server.js`에서는 `/api/models-bundle`로 한 번에 묶어 받아 로드하고, 정적 호스팅에서는 개별 `.glb` 파일로 자동 폴백합니다.

## 라이선스

- **Kenney Holiday Kit (2.0)** — CC0 1.0 (Creative Commons Zero)
  - 개인 · 교육 · 상업 용도 모두 무료로 사용할 수 있으며, 출처 표기는 필수가 아닙니다(권장: `Kenney` 또는 `www.kenney.nl`).
  - 라이선스 전문: [`models/LICENSE-Kenney.txt`](./models/LICENSE-Kenney.txt)
  - 배포처: https://kenney.nl/assets/holiday-kit
- **Kenney Fantasy Town Kit (2.0)** — CC0 1.0 (Creative Commons Zero)
  - 개인 · 교육 · 상업 용도 모두 무료로 사용할 수 있으며, 출처 표기는 필수가 아닙니다(권장: `Kenney` 또는 `www.kenney.nl`).
  - 라이선스 전문: [`models/fantasy-town/LICENSE-Kenney.txt`](./models/fantasy-town/LICENSE-Kenney.txt)
  - 배포처: https://kenney.nl/assets/fantasy-town-kit
- **Three.js** — MIT License (CDN으로 불러옴)
