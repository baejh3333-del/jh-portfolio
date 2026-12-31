# 배정현 포트폴리오

어? 하는 순간을 보고, 아! 하는 장면을 만듭니다.

https://jh-portfolio-eta.vercel.app

‘어’와 ‘아’는 획 하나의 방향만 다릅니다. 이 사이트는 화면을 나누는 검은 기둥이 글자의 세로획이고,
옆의 짧은 획을 움직이면 「어?」(누군가 멈칫한 장면)가 「아!」(그 사람 쪽에서 만든 것)로 바뀝니다.

## 구조

```
index.html   마크업과 문구
site.css     스타일. 움직임은 변수 --p (0 = 어, 1 = 아) 하나로 정해집니다
site.js      획 끌기와 누르기, 스크롤할 때 한 번 넘기기, 포스터 크게 보기
img/         이미지, 파비콘, 링크 미리보기
fonts/       LINE Seed KR (한글 2,350자와 라틴 문자만 남긴 파일)
```

빌드 과정이 없는 정적 사이트입니다. `main`에 올리면 Vercel에 배포됩니다.

로컬에서 보기: `npx serve .`

이전 디자인은 태그 `before-redesign-2026-12-31`에 있습니다.

글꼴: LINE Seed, LY Corporation, SIL Open Font License 1.1
