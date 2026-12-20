# 후빌 크리스마스 3D 광장 & 잠입 게임

브라우저에서 바로 즐기는 3D 크리스마스 광장과 잠입 게임입니다.
[Kenney Holiday Kit](https://kenney.nl/assets/holiday-kit)의 3D 모델 99개와
[Kenney Fantasy Town Kit 2.0](https://kenney.nl/assets/fantasy-town-kit)의 3D 모델 167개,
총 **266개 `.glb` 모델**을 함께 담았습니다.

- **플레이 (GitHub Pages):** https://doooodo.github.io/whoville-christmas-3d/
- **메인 파일:** [`index.html`](./index.html) — 파일 하나로 실행되며, Three.js r128과 Tailwind CSS를 CDN에서 불러옵니다.

## 조작

| 입력 | 동작 |
| --- | --- |
| `WASD` / 모바일 조이스틱 | 이동 |
| 드래그 / ◀ ▶ 버튼 | 시점 회전 |
| 시점 버튼 | 백뷰 · 쿼터뷰 전환 |
| 자동 회전 버튼 | 자동 회전 ON / OFF |

## 파일 구조

```
.
├── index.html                    # 후빌 크리스마스 광장 3D (GitHub Pages 메인 페이지)
├── models/                       # Kenney Holiday Kit 2.0 GLB 모델 99개 (크리스마스 · 겨울)
│   ├── *.glb
│   ├── LICENSE-Kenney.txt        # Kenney 라이선스 전문
│   └── fantasy-town/             # Kenney Fantasy Town Kit 2.0 GLB 모델 167개 (중세 판타지 마을)
│       ├── *.glb
│       └── LICENSE-Kenney.txt
└── README.md
```

## `models/` 폴더 사용법

`models/`의 모든 `.glb` 파일은 Three.js의 `GLTFLoader`로 바로 불러올 수 있습니다.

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
| 기차 · 레일 | `train-locomotive.glb`, `train-wagon.glb`, `trainset-rail-straight.glb` 등 |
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

> 참고: 현재 `index.html`의 장면은 Three.js 코드로 직접 그리는 방식이라 `models/`의 `.glb`를 자동으로 불러오지는 않습니다. 원하는 모델을 위 예시처럼 `GLTFLoader`로 불러와 장면에 넣을 수 있도록 모델을 함께 제공합니다.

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
