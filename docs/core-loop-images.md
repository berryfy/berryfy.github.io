# 코어 루프 삽화

OpenAI ImageGen을 사용했다. 표지와 어두운 원본은 참조 없이 그렸다. 각 원본의 위아래 장면을 분리하고, 밝은 버전은 해당 원본을 참조해 만들었다. 농장 장면은 농사 게임의 구조를 설명하는 창작 삽화다. 우리 집 마왕님은 기존 자사 스토어 이미지 queen-04, queen-06, queen-08을 언어별로 사용한다.

## 표지

> Premium 1.905:1 landscape editorial blog thumbnail matching a game design series. Bold tactile hand painted gouache, colored pencil texture on dark deep indigo paper, crisp high contrast, rich orange highlights. Left half large chunky cream retro block lettering with purple extrusion, TWO lines exactly 'CORE' above 'LOOP'. Right half: an oversized shiny golden game coin with embossed star, encircled by two bold curved arrows (top turquoise arrow points RIGHT, bottom vermilion points LEFT) forming a brilliant circular loop. Jewel puzzle tiles, tiny sparks flying. Strong simple silhouette, no clutter. Leave generous 8% safe margins, no other text or logos. Keep lettering above lower quarter.

## 본문 공통 지시

> Square 1:1 image sheet containing exactly TWO completely independent 2:1 wide landscape editorial illustrations STACKED VERTICALLY, cut precisely at y=50%. No borders, gutters or text. Keep all subjects at least 8% away from middle seam, no overlap between halves. Each panoramic scene is a complete separate image for a mobile game design blog. Exquisite tactile gouache, colored pencil, deep midnight indigo paper ground, gold rim lighting, teal and coral, expressive shapes, no typography, no numbers, no brand logos.

### play · cycle

> TOP HALF: a joyful adult woman with dark bobbed hair in golden yellow sweater sitting on her sofa at night playing on a smartphone, screen glow illuminating a delighted grin, a few colorful puzzle blocks and stars floating around the phone. BOTTOM HALF: simple diagram with three evenly spaced large groups left to right: exactly three matching shiny red square tiles in a row, then a gold arrow pointing right to a pile of gold star coins, then another right arrow pointing to a cute blue rocket booster. A turquoise return arrow below the three groups sweeps from rocket back to tiles pointing LEFT. No people in bottom.

### cascade · arc

> TOP HALF: close-up of an original match three game board, straight-on view. Saturated glossy square puzzle blocks in a grid. Three bottom tiles explode in a line of golden light sparks, the colorful tiles above them are falling into gaps with downward speed streaks. BOTTOM HALF: contrast two visual metaphors, side by side. LEFT a smooth circular loop of a miniature winding road with a small red racing car driving around it, seen from above. RIGHT a large magical open storybook with a single path leading from the pages to a castle on a mountain peak beyond, warm glow. No interaction between the two metaphors.

### scales · farm

> TOP HALF: clear three stage panoramic infographic from left to right, three distinct large isolated illustrated icons separated by two small gold chevrons: a fingertip tapping a sparkling gem, a golden trophy with stars, a miniature lush island world map with path to a mountaintop castle. BOTTOM HALF: idyllic original cozy farm panorama at dusk, close foreground farmer with straw hat watering green sprouts, neat rows of mature vegetables, a wooden harvest bin, barn with glowing windows, mountains and a crescent moon in background. Not pixel art.

### harvest · broken

> TOP HALF: sequence of three illustrated objects on navy, left to right: wooden crate overflowing with freshly harvested bright carrots, gold arrow to stack of shiny gold coins, gold arrow to a seed packet with carrot illustration and seeds sprouting in rich soil. BOTTOM HALF: An overwhelmed bored young adult male gamer with round glasses and teal hoodie, chin resting in hand, looking at phone beside a huge pile of unused game currency, a prominent broken gold chain link hovers over coins, clear visual metaphor for a disconnected reward.

### test · difficulty

> TOP HALF: close tabletop still life of a game designer's open cream notebook on navy desk. On the paper a simple sketch of three red puzzle blocks, a right arrow to gold coins, a right arrow to a tiny blue rocket, and several hand drawn checked squares, NO letters or words. A real stopwatch and pencil rest alongside, warm desk light. BOTTOM HALF: game difficulty as a three part mountain landscape, left a dull flat trail through plains, center a tiny determined hiker in red cape climbing a delightful ascending trail to golden flag atop a manageable hill, right a dramatic impossibly sheer vertical cliff disappearing into clouds. One continuous visual terrain panorama, no arrows.

## 라이트 모드

> Make a light mode alternate colorway of this exact square two-image sheet. Keep the precise horizontal boundary at 50%, each illustration in its original half. Preserve layout, expressions and arrows exactly. Replace dark backgrounds with warm ivory paper, change night lighting to airy sunlit morning and skies to pale sky blue. Bright but saturated color, dark colored pencil outlines, tactile gouache. Leave all objects legible; no new elements or text.

## 변환 명령

원본 폴더를 originals에 지정하고 실행한다.

```sh
cwebp -quiet -m 6 -q 82 -resize 1200 630 "$originals/exec-cb419e66-5e31-4cbd-a786-ca78000955ac.png" -o public/images/blog/core-loop-cover.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-44d9ce61-7cd5-4baa-8067-b6a90fcca214.png" -o public/images/blog/core-loop-play.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-be9fcd92-f65a-48cd-b0ff-4b73c9d1c6fb.png" -o public/images/blog/core-loop-play-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-44d9ce61-7cd5-4baa-8067-b6a90fcca214.png" -o public/images/blog/core-loop-cycle.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-be9fcd92-f65a-48cd-b0ff-4b73c9d1c6fb.png" -o public/images/blog/core-loop-cycle-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-bca648ed-ede6-4dcc-915d-464cfe68e6e7.png" -o public/images/blog/core-loop-cascade.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-c2da1dc7-f0ec-474b-bdec-b04852bef69e.png" -o public/images/blog/core-loop-cascade-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-bca648ed-ede6-4dcc-915d-464cfe68e6e7.png" -o public/images/blog/core-loop-arc.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-c2da1dc7-f0ec-474b-bdec-b04852bef69e.png" -o public/images/blog/core-loop-arc-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-797c9812-c755-487d-8be5-ca93531ae544.png" -o public/images/blog/core-loop-scales.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-adf31d41-d283-429b-8303-1cd8bdc92a07.png" -o public/images/blog/core-loop-scales-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-797c9812-c755-487d-8be5-ca93531ae544.png" -o public/images/blog/core-loop-farm.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-adf31d41-d283-429b-8303-1cd8bdc92a07.png" -o public/images/blog/core-loop-farm-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-626983b7-3c60-4f63-9f39-a52aa6fb0df1.png" -o public/images/blog/core-loop-harvest.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-43e69a52-e2aa-4ffc-ae15-f854bdf67532.png" -o public/images/blog/core-loop-harvest-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-626983b7-3c60-4f63-9f39-a52aa6fb0df1.png" -o public/images/blog/core-loop-broken.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-43e69a52-e2aa-4ffc-ae15-f854bdf67532.png" -o public/images/blog/core-loop-broken-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-432c4c6f-23b2-4844-bf3f-9dccf5509ca4.png" -o public/images/blog/core-loop-test.webp
cwebp -quiet -m 6 -q 78 -crop 6 2 1240 620 "$originals/exec-97bb0d5e-a9f2-4731-965c-3cac7086a867.png" -o public/images/blog/core-loop-test-light.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-432c4c6f-23b2-4844-bf3f-9dccf5509ca4.png" -o public/images/blog/core-loop-difficulty.webp
cwebp -quiet -m 6 -q 78 -crop 6 630 1240 620 "$originals/exec-97bb0d5e-a9f2-4731-965c-3cac7086a867.png" -o public/images/blog/core-loop-difficulty-light.webp
```
