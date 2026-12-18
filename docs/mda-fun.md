# 여덟 가지 재미 삽화

OpenAI ImageGen으로 각각 네 장면을 담은 정사각형 원본 두 장을 만든 다음, 각 원본을 참조해 밝은 버전을 만들었다. 표의 순서대로 왼쪽 위부터 행 단위로 읽는다.

## 감각부터 도전까지

원본 `exec-2112fa8f-8b57-4a5c-a158-5e43e3caec3b.png`

> A perfectly square 1:1 full bleed illustration sheet of FOUR independent square game vignettes, aligned in a precise 2x2 grid. Cuts at exactly 50% horizontal and vertical. NO gutters, frames, border lines, text, letters, captions, numbers or logos. Each quadrant is a complete separate image with its own centered focal point and safe margins, no overlap, no element crosses the center seams. Leave bottom right of EACH vignette low detail. Editorial fantasy game blog, sumptuous tactile gouache and colored pencil on midnight navy paper, indigo backgrounds with glowing amber rim lights, rich turquoise and coral accents. High contrast, simple bold silhouettes, very readable at tiny thumbnail size, expressive faces, cozy picture book illustration. TOP LEFT: tactile sensation, an explosive satisfying pop of colorful chunky square puzzle blocks shattering into bright geometric confetti with radiant sparkles, no people. TOP RIGHT: fantasy, a smiling dark bob-haired young adult witch in a big purple pointed hat and gold scarf holding up a glowing turquoise potion in a little alchemy shop. BOTTOM LEFT: narrative, a magical open storybook with a tiny glowing golden fairy tale castle and a winding road rising out of its pages, no writing. BOTTOM RIGHT: challenge, dramatic side view of a little brave armored knight with raised silver sword and red cape facing a huge snarling green dragon head, clear scale contrast.

## 교류부터 소일거리까지

원본 `exec-67053fde-5ba1-458c-a4fd-91dbdf408bbc.png`

> A perfectly square 1:1 full bleed illustration sheet of FOUR independent square game vignettes, aligned in a precise 2x2 grid. Cuts at exactly 50% horizontal and vertical. NO gutters, frames, border lines, text, letters, captions, numbers or logos. Each quadrant is a complete separate image with its own centered focal point and safe margins, no overlap, no element crosses the center seams. Leave bottom right of EACH vignette low detail. Editorial fantasy game blog, sumptuous tactile gouache and colored pencil on midnight navy paper, indigo backgrounds with glowing amber rim lights, rich turquoise and coral accents. High contrast, simple bold silhouettes, very readable at tiny thumbnail size, expressive faces, cozy picture book illustration. TOP LEFT: fellowship, two cheerful young adult friends, a woman and man of different skin tones, high fiving one another after a co-op victory, teal and orange sweaters, big delighted smiles. TOP RIGHT: discovery, a mysterious secret stone doorway standing ajar in an overgrown forest wall, a bright sunlit path and a glowing golden treasure chest visible through the opening. BOTTOM LEFT: expression, a charming isometric cutaway miniature custom furnished cozy room with pink striped wallpaper, a teal armchair, potted plants, wall paintings and a yellow rug. BOTTOM RIGHT: relaxing pastime, a content young adult with a short dark bob and golden sweater and headphones relaxing on a train looking down at her smartphone by the window with a twilight city passing outside.

## 라이트 모드

각각 위의 원본을 참조했다.

> Make a LIGHT THEME alternate colorway of this exact 2x2 square illustration grid. All four separate scenes MUST retain the exact same subjects, details, expressions, poses, framing and positions. Keep the four equal square quadrants exactly at 50% without gutters, dividers or borders. Transform navy backgrounds, night and twilight to bright soft daylight, warm ivory watercolor paper, light pastel sky, airy sunlight. Preserve rich jewel colors, clear dark pencil contours, tactile gouache details, strong contrast. No text.

## WebP 변환

원본 폴더를 originals에 지정한 뒤 Bash에서 실행한다. 장면 경계가 섞이지 않도록 안쪽을 잘라낸다.

```bash
for spec in '2112f dark sensation fantasy narrative challenge' '67053 dark fellowship discovery expression submission' 'b2655 light sensation fantasy narrative challenge' '00b05 light fellowship discovery expression submission'; do
  set -- $spec
  sheet=$1
  theme=$2
  shift 2
  i=0
  for name in "$@"; do
    cwebp -quiet -m 6 -q 80 -crop $((4+626*(i%2))) $((4+626*(i/2))) 620 620 -resize 512 512 "$originals"/exec-"$sheet"*.png -o "public/images/blog/mda-fun-$name-$theme.webp"
    i=$((i+1))
  done
done
```
