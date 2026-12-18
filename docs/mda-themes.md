# MDA 본문 삽화 테마별 WebP

OpenAI ImageGen으로 생성했다. 기존 저자 및 세 층 삽화의 생성 기록은 [저자](mda-authors.md)와 [세 층](mda-layers.md)을 참고한다. 최종 배포본은 원본 PNG에서 아래 명령으로 다시 변환했다. 파일명은 생성 ID 앞부분으로 구분한다.

```sh
for pair in sketch:cbc8 sketch-light:56c26 authors:603d authors-light:e98e layers:21f1 layers-light:56b7 views:3c77 views-light:14abb; do
  cwebp -m 6 -resize 1440 0 -q 80 "$originals"/exec-${pair#*:}*.png -o public/images/blog/mda-${pair%:*}.webp
done
```

## 노트와 저자

각각 기존 어두운 버전의 원본 PNG를 참조했다.

> Create a light theme color variant of this exact 2:1 wide desk illustration. Change dark tabletop to light honey blond wood, soft morning window lighting, ivory paper with clear crisp pencil drawing. Preserve exact smartphone game, objects, and composition. Preserve the original framing and painterly texture. No text.

> Create a light theme color variant of this exact 2.5:1 portrait triptych, keeping all facial identities, features, expressions, clothes and game doodles unchanged. Change navy background to pale cream paper with soft peach and pale blue gouache and fine golden ochre diagrams. Preserve the original framing and painterly texture. No text.

## 디자이너와 플레이어

초안은 참조 이미지 없이 생성했다.

> Wide 2.5:1 hand-painted editorial diagram, midnight navy gouache paper background, rich colored pencil texture. At far LEFT a young male game designer with round glasses and teal sweater facing right sketching potion bottles in a notebook with a pencil. At far RIGHT a smiling adult woman with short dark bob and golden yellow sweater facing left enjoying her smartphone. In the wide space BETWEEN them place three large evenly spaced floating game icons in ONE horizontal line: a turquoise gear, a pair of small magic potion bottles pouring coral liquid from one into another, a glowing coral heart. Above the icons draw ONE long straight gold arrow pointing RIGHT from designer toward player. Below the icons draw ONE long straight turquoise arrow pointing LEFT from player toward designer. The two arrows MUST face opposite directions. Simple clear visual hierarchy, big readable symbols, no letters or words, no extra arrows.

두 버전 모두 초안 exec-a1aeb8fe-2ba2-44d0-b2d1-94bca462d520.png를 참조했다.

> Edit this exact wide diagram. Replace the central TWO pouring bottles with a SINGLE upright open rectangular glass potion bottle filled with three perfectly horizontal distinct layers of coral, yellow, purple liquid, no cork and no pouring. Preserve both people, gear, heart, top arrow pointing right, bottom arrow pointing left, original layout. Keep dark navy background.

> Edit this exact wide diagram. Replace the central TWO pouring bottles with a SINGLE upright open rectangular glass potion bottle filled with three perfectly horizontal distinct layers of coral, yellow, purple liquid, no cork and no pouring. Preserve both people, gear, heart, top arrow pointing right, bottom arrow pointing left, original layout. Replace dark navy with very light ivory paper and make arrows dark ochre and deep teal.
