# 몰입과 난이도 곡선 삽화

OpenAI ImageGen으로 표지와 어두운 버전의 원본을 참조 없이 생성했다. 밝은 버전은 대응하는 어두운 원본 PNG를 참조했다. 각 원본의 위아래 장면을 분리했다. 수중 장면, 아케이드 기계, 설정 화면과 포션은 게임의 원리를 설명하기 위한 창작 삽화다. 세 그래프는 실제 측정값이 아닌 설명용 예시로 FlowChart.tsx에서 그린다.

## 표지

> Landscape 1.905:1 premium illustrated blog cover for a mobile game design series, crisp gouache and colored pencil on midnight indigo paper, glowing golden rim lights. A thrilling simple graphic. The ONLY text is FLOW in massive chunky slanted warm cream capital letters with deep teal offset extrusion, left half of frame. On the right half an original small agile fantasy adventurer in teal jacket with fluttering long scarlet scarf and a tan backpack mid leap between floating grassy rock platforms that rise in height toward the upper right. Golden coins curve along the jump trajectory toward a tiny bright yellow flag. Distant blue mountains and sparse star sparks. Strong clean silhouettes, vivid coral and turquoise, no border or insignia, no other words. Keep letters, flag and person safely inside 8 percent margins and above lower quarter. Full bleed.

## 공통 지시

> Square 1:1 image sheet containing exactly TWO completely independent 2:1 wide landscape editorial illustrations STACKED VERTICALLY, cut precisely at y=50%. No borders, gutters or text. Keep all subjects at least 6% away from middle seam, no overlap between halves. Each panoramic scene is a complete separate image for a mobile game design blog. Exquisite tactile gouache, colored pencil, deep midnight indigo paper ground, gold rim lighting, teal and coral, expressive shapes, clear silhouettes, no typography, no numbers, no brand logos.

### extremes · focus

> TOP HALF: two portrait vignettes side by side: on left a young adult man in teal hoodie with tousled hair and round glasses grimacing in frustration while playing on his phone, comic storm cloud. On the right a bored woman with short dark bob in a yellow sweater yawning with eyes closed looking at a phone. BOTTOM HALF: three evenly spaced vignettes of people deeply focused on their crafts: helmeted rock climber reaching for a hold, chess master thinking over a chess board, and artist painting on a vertical easel.

### clock · practice

> TOP HALF: absorbed smiling young adult woman with short dark bob in yellow sweater in three quarter profile playing a smartphone, illuminated by cyan screen, a large translucent clock face without numbers dissolves into gold fireflies and sparkles behind her. BOTTOM HALF: side by side portraits of the same man with round glasses holding an identical gamepad: LEFT beginner startled, struggling with sweat bead, RIGHT seasoned expert playing with one hand casually and smiling. A tiny floating platform game level between them.

### depth · choice

> TOP HALF: side-on cutaway underwater seascape. Clear horizontal zones, rippling blue surface with sunbeams, shoal of tiny gold fish up high, single glowing turquoise small jellyfish hero mid-depth, silhouette of massive menacing sea predator low in deep violet abyss. BOTTOM HALF: underwater adventure, a small luminescent turquoise jellyfish hovering at fork between a safe shallow turquoise coral garden on left and a deep purple chasm with a glowing orange lure on right. Rich layers and magical depths.

### climb · rest

> TOP HALF: original adventurer with ponytail, teal jacket, red scarf and backpack trudges up seemingly endless steep straight stone staircase ascending diagonally from bottom left to top right into distant clouds, exhausted. BOTTOM HALF: same ponytailed adventurer in teal jacket, red scarf and backpack happily sitting at a campfire on a level ledge, looking toward a series of progressively higher peaks with a small gold flag beyond. Cozy pause after a difficult climb.

### auto · assist

> TOP HALF: behind the scenes inside the cutaway back of a fantasy arcade machine, a small mechanical brass automaton turns a large difficulty dial with green to red segments and no letters while a focused young adult human player outside is unaware. BOTTOM HALF: close-up, a human fingertip adjusting the middle of three tactile horizontal game accessibility sliders with golden knobs on a teal panel. Along the left a snail icon, a lightning bolt and shield icon. No writing.

### lock · observe

> TOP HALF: magical potion puzzle still life on wooden shelf. Three large open glass bottles with neat horizontal liquid bands of pink, teal, purple. One extra special fourth glass bottle sealed by an oversized ornate brass padlock, a gold key lying on the table beside it. BOTTOM HALF: cozy playtest session in small indie studio. Left, young adult woman in yellow sweater holding a phone engaged in a puzzle; right young adult designer in round glasses, teal hoodie observing and taking notes with pencil on paper, looking toward phone. No text.

## 라이트 모드

첫 번째 원본에는 다음 지시를 썼다.

> SQUARE canvas 1:1 aspect ratio. Recolor this exact square image. Keep the two stacked rows exactly matching reference width and height, no horizontal expansion, no changes to framing. Change ONLY dark paper background to warm pale ivory and give it sunlight. Keep all subjects, focused poses and saturated gouache styling. No words. Output MUST be square.

그 밖의 원본에는 다음 지시를 썼다.

> Create the light mode companion to this exact square sheet of TWO independent 2:1 illustrations stacked vertically. Keep the exact midpoint seam at 50%, same composition in each half, preserve all subjects and expressions exactly. Change midnight backgrounds to bright warm ivory watercolor paper, night to sunny daytime, soft sky blues, deep water to luminous turquoises. Preserve vivid jewel colors and sharp dark pencil outlines. No words, lettering, frames or gutters.

## 변환 명령

원본 폴더를 originals에 지정하고 실행한다.

```sh
cwebp -quiet -m 6 -q 82 -resize 1200 630 "$originals/exec-c7a7ffb5-9cc5-40d1-b716-9a9651332f3e.png" -o public/images/blog/flow-cover.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-4f27d64d-27d5-44fb-985b-e13a360ab43a.png" -o public/images/blog/flow-extremes.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-18b3f5ab-c18d-4e23-9eee-7826a710cfee.png" -o public/images/blog/flow-extremes-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-4f27d64d-27d5-44fb-985b-e13a360ab43a.png" -o public/images/blog/flow-focus.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-18b3f5ab-c18d-4e23-9eee-7826a710cfee.png" -o public/images/blog/flow-focus-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-a58b4190-2792-4bc3-8b14-3908fe7b17be.png" -o public/images/blog/flow-clock.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-3fec43ec-6f8e-4f4c-a8fb-6c8e7ca4d2a5.png" -o public/images/blog/flow-clock-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-a58b4190-2792-4bc3-8b14-3908fe7b17be.png" -o public/images/blog/flow-practice.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-3fec43ec-6f8e-4f4c-a8fb-6c8e7ca4d2a5.png" -o public/images/blog/flow-practice-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-7d30acd7-4fb1-4a99-bb8a-58c8aaaa2eb1.png" -o public/images/blog/flow-depth.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-da32dcaa-bc81-4337-82db-6034e2f45146.png" -o public/images/blog/flow-depth-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-7d30acd7-4fb1-4a99-bb8a-58c8aaaa2eb1.png" -o public/images/blog/flow-choice.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-da32dcaa-bc81-4337-82db-6034e2f45146.png" -o public/images/blog/flow-choice-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-b3f840b1-7bc6-47e5-9a9d-cf07b35c44d3.png" -o public/images/blog/flow-climb.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-989c26a3-2f79-47e2-b9f8-8b9e04bd86d0.png" -o public/images/blog/flow-climb-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-b3f840b1-7bc6-47e5-9a9d-cf07b35c44d3.png" -o public/images/blog/flow-rest.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-989c26a3-2f79-47e2-b9f8-8b9e04bd86d0.png" -o public/images/blog/flow-rest-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-59d9fe16-758b-4e50-ac5b-3f2223f865fc.png" -o public/images/blog/flow-auto.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-fcf332a4-0cc1-4787-8f51-a4d42941a57a.png" -o public/images/blog/flow-auto-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-59d9fe16-758b-4e50-ac5b-3f2223f865fc.png" -o public/images/blog/flow-assist.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-fcf332a4-0cc1-4787-8f51-a4d42941a57a.png" -o public/images/blog/flow-assist-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-d9ebc29c-dc42-458f-a17d-a7f501bd0a14.png" -o public/images/blog/flow-lock.webp
cwebp -quiet -m 6 -q 77 -crop 26 6 1200 600 "$originals/exec-17ae12e7-1931-44d1-a919-2ced76a6e326.png" -o public/images/blog/flow-lock-light.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-d9ebc29c-dc42-458f-a17d-a7f501bd0a14.png" -o public/images/blog/flow-observe.webp
cwebp -quiet -m 6 -q 77 -crop 26 636 1200 600 "$originals/exec-17ae12e7-1931-44d1-a919-2ced76a6e326.png" -o public/images/blog/flow-observe-light.webp
```
