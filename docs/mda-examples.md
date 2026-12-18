# MDA 사례 삽화

OpenAI ImageGen으로 네 장면을 각각 생성했다. 다크 모드는 참조 없이 만들었으며 라이트 모드는 같은 장면의 다크 모드 PNG를 참조했다. 코어 루프는 설명용 예시다.

## 공통 프롬프트

> Landscape 2.5:1 panoramic single editorial illustration, full bleed. Beautiful tactile gouache and colored pencil picture book art on deep ink navy paper. Golden rim light, saturated turquoise and coral, simple readable bold silhouettes, handsome hand-drawn details, sparse background, designed for mobile. Keep bottom right corner clear.

## timer

> A striking two-panel comparison. Same young adult woman with dark bob and yellow sweater playing the same mobile puzzle on a teal phone in each half, same pose, chest up. Left: thrilled wide-eyed smile, just barely winning, golden sparks. A prominent simple teal digital countdown timer BESIDE her shows precisely "00:30". Right: visibly frustrated brows, clenched teeth and a tiny sweat drop, beside a coral timer showing precisely "00:20". Only the two timer readouts, no other typography. No center border.

## gap

> A close editorial scene at a property trading tabletop game. Left: an engaged confident young adult man with glasses and teal cardigan leaning forward, with tall stacks of gold coins and a miniature town of many green houses directly in front of him. Right: a bored young adult woman with dark bob in yellow sweater, cheek in palm, staring off into space, with just ONE lonely copper coin in front of her. Between them is a simple path of colorful square game spaces and wooden pawns on the table. Show their expressions and wealth disparity unmistakably. No branding, letters or text.

## rules

> Three separate equally sized still-life vignettes on one uninterrupted background. Visual menu of three alternative tabletop rule changes. LEFT: a small coral wooden pawn receiving a single large gold coin with a plus sign engraved, tiny sparkle. CENTER: a gold coin falling into the slot of a closed teal tax collection box next to a tall stack of gold coins and several miniature red houses. RIGHT: a large beautiful brass hourglass with nearly all sand at the bottom and a tiny checkered finish flag. Keep the groups isolated with breathing space. No arrows, hands, typography, words or numbers.

## loop

> An elegant three-step cycle diagram of a magical potion shop. Three large fully separate, instantly readable icons in a horizontal line. LEFT a rolled parchment order with only a single simple purple potion silhouette drawn on it, CENTER three open glass bottles with distinct horizontal layers of purple, mint and gold liquids (color sorting puzzle), RIGHT a happy round ginger cat customer holding a finished sparkling solid purple potion in its paws. Two small golden arrows point right between the icons. One long sweeping teal return arrow travels underneath from right to left, arrowhead on the LEFT below scroll. No letters or numbers.

## 라이트 모드 편집

> Make the light mode companion to this exact 2.5:1 illustration. Same exact framing, poses, faces, objects and graphic symbols in same positions. Change deep navy background to warm ivory paper with pale peach watercolor shadows and airy morning light. Keep rich color, dark pencil contours, saturated gouache. Preserve any digits or arrows exactly as in reference with strong contrast. No new text.

## WebP 변환

원본 폴더를 originals에 지정하고 실행한다.

```sh
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-1a95beb4-62f3-4c9a-8233-19fd1962d932.png" -o public/images/blog/mda-timer.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-6d794763-ca2c-4a8a-bf3d-ca99d6e12a97.png" -o public/images/blog/mda-timer-light.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-76e222a3-81c5-4765-b140-27fbde3fe943.png" -o public/images/blog/mda-gap.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-92ec8e2e-8961-4557-a7fe-06df879cd3ce.png" -o public/images/blog/mda-gap-light.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-e99ddf45-1dd1-4c7c-9f45-698494e3ecce.png" -o public/images/blog/mda-rules.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-5c7e3bc2-97b6-406b-8ade-54db7a076561.png" -o public/images/blog/mda-rules-light.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-3c2b9102-5e27-4cd0-b96a-20939b3a4288.png" -o public/images/blog/mda-loop.webp
cwebp -quiet -m 6 -q 80 -resize 1440 576 "$originals/exec-a1bf51e9-a5bd-421a-97b7-dff3a2ebe209.png" -o public/images/blog/mda-loop-light.webp
```
