# 후빌 크리스마스 3D 광장

브라우저에서 바로 걸어 다니며 즐기는 3D 크리스마스 광장입니다.
[Kenney Holiday Kit](https://kenney.nl/assets/holiday-kit)의 3D 모델 99개와
[Kenney Fantasy Town Kit 2.0](https://kenney.nl/assets/fantasy-town-kit)의 3D 모델 167개,
총 **266개 Kenney `.glb` 모델**을 함께 담았고, `index.html`이 `THREE.GLTFLoader`로 이 모델들을 불러와 겨울밤 광장을 구성합니다.

- **플레이 (GitHub Pages):** https://doooodo.github.io/whoville-christmas-3d/?v=993becb
- **메인 파일:** [`index.html`](./index.html) — 파일 하나로 실행되며, Three.js r128과 Tailwind CSS를 CDN에서 불러옵니다.

## 광장 구성

- **Kenney 3D `.glb` 모델** — Fantasy Town Kit 파츠로 조립한 동화풍 마을 건물 14채와 Holiday Kit 오두막·장식, 초대형 트리(`tree-decorated-snow.glb`), 가로등(`lantern.glb`), 눈사람, 순록과 썰매, 선물 상자, 풍차, 분수대, 가판대, 사탕지팡이 길, 호두까기 인형, 진저브레드 남매
- **플레이어 캐릭터 3종** — 상단 `캐릭터` 버튼으로 **엘프 → 산타 → 그린치**를 즉시 전환합니다. 캐릭터마다 팔다리 걷기 모션과 눈 위 발자국이 있습니다.
- **미니 크리스마스 기차** — 중앙 트리 둘레 원형 레일 위를 5량 편성(기관차 · 탄수차 · 선물 화차 · 통나무 화차 · 객차)이 하얀 증기를 내뿜으며 계속 순환 주행합니다.
- **겨울밤 연출** — 눈송이와 별빛, 창문의 따뜻한 불빛, 굴뚝 연기, 모닥불, 반짝이는 전구, GAME ZONE 아치 게이트가 있고, 시야를 가리는 건물과 나무는 자동으로 반투명하게 처리됩니다.

## 조작

| 입력 | 동작 |
| --- | --- |
| `WASD` / 방향키 / 모바일 조이스틱 | 이동 |
| 캔버스 좌우 드래그 | 시점 좌우 회전 |
| 캔버스 상하 드래그 | 시점 상하 회전 (로우앵글 ~ 하늘에서 내려다보기) |
| `◀` `▶` 버튼 / `Q` `E` | 시점 45°씩 회전 |
| `캐릭터` 버튼 | 엘프 · 산타 · 그린치 전환 |

카메라는 플레이어와의 거리가 고정된 쿼터뷰이며, 자동 회전과 줌은 없습니다.

## 로컬에서 실행

`.glb` 모델은 `file://`로 HTML을 바로 열면 브라우저 보안(CORS) 때문에 불러와지지 않습니다. 위 GitHub Pages 주소로 열거나, 저장소 폴더에서 아래처럼 로컬 서버를 띄워 확인하세요.

```bash
npm install
npm run dev   # http://localhost:3000
```

## 파일 구조

```
.
├── index.html                    # 후빌 크리스마스 광장 3D (GitHub Pages 메인 페이지)
├── server.js                     # 로컬 확인용 간단 Express 서버 (npm run dev)
├── package.json
├── models/                       # Kenney Holiday Kit 2.0 GLB 모델 99개 (크리스마스 · 겨울)
│   ├── *.glb                     #   (+ 실험용 캐릭터 모델 santa.glb · grinch.glb 2개)
│   ├── Textures/colormap.png     # Kenney 모델 공용 텍스처
│   ├── LICENSE-Kenney.txt        # Kenney 라이선스 전문
│   └── fantasy-town/             # Kenney Fantasy Town Kit 2.0 GLB 모델 167개 (중세 판타지 마을)
│       ├── *.glb
│       └── LICENSE-Kenney.txt
└── README.md
```

## `models/` 폴더 사용법

`models/`의 모든 `.glb` 파일은 Three.js r128의 `THREE.GLTFLoader`로 바로 불러올 수 있습니다. `index.html`도 같은 방식으로 모델을 불러오고, 같은 모델을 여러 곳에 놓을 때는 한 번 불러온 원본을 `clone()` 해서 재사용합니다.

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
<script>
  const loader = new THREE.GLTFLoader();
  loader.load('./models/tree-decorated-snow.glb', (gltf) => {
    scene.add(gltf.scene);
  });

  // Fantasy Town Kit 모델은 models/fantasy-town/ 아래에 있습니다.
  loader.load('./models/fantasy-town/windmill.glb', (gltf) => {
    scene.add(gltf.scene);
  });
</script>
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
