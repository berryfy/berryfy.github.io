# MDA 논문 저자 삽화

OpenAI ImageGen으로 각 인물의 공개 프로필을 참고해 그린 초상화다. 세 사람이 함께 촬영한 사진이나 2004년 당시의 모습은 아니다. 참고 사진은 사이트에 포함하지 않았으며 원본 사진의 재사용 라이선스는 확인되지 않았다.

- [로빈 휴니키 · D.I.C.E.](https://www.diceeurope.org/images/speakers/18-hunicke-390.jpg)
- [마크 르블랑 · GDC](https://media.eventapps.techweb.com/speaker/Marc%20LeBlanc_457260_1513208124.jpg)
- [로버트 주벡 · 노스웨스턴 대학교](https://www.cs.northwestern.edu/~rob/images/rob.jpg)

## 생성 프롬프트

> Wide 2.5:1 horizontal editorial portrait triptych of three game design scholars. Three equally sized individual head and shoulder portraits in one continuous image, LEFT Robin Hunicke from reference a (red hair and bangs, orange), CENTER Marc LeBlanc from reference b (grey side part, clean shaven, black tee), RIGHT Robert Zubek from reference c (short cropped hair, narrow rectangular glasses). Preserve their distinct facial likenesses closely. All faces clearly visible, full hair with margin above. Hand painted gouache, colored pencil texture, golden rim light, richly layered ink navy background with subtle thin chalk diagrams of dice, game pawns and arrows in negative space. Warm thoughtful illustrated magazine feature, beautifully composed, no text, no letters, no captions or borders. No staged meeting.

## 변환 명령

`cwebp -q 84 exec-603dcd50-4771-40b0-a952-310159926b8c.png -o public/images/blog/mda-authors.webp`
