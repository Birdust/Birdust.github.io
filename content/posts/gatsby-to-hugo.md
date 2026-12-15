---
title: "블로그를 Gatsby에서 Hugo로 옮겼다"
date: 2026-12-15T09:00:00+09:00
categories: ["DevOps"]
tags: ["Hugo", "GitHub Pages", "GitHub Actions"]
description: "npm 의존성 수백 개짜리 블로그를 바이너리 하나로. 테마는 archie, 메인은 90년대 웹처럼."
snippetLang: "bash"
snippet: |
  $ hugo new content posts/my-post.md
  $ hugo server -D
  # http://localhost:1313
---

Gatsby 스타터로 만든 블로그를 Hugo로 옮겼습니다.

## 왜 옮겼나

- 글 몇 편짜리 블로그에 node 패키지 의존성이 너무 많았습니다.
- Hugo는 실행 파일 하나로 빌드가 끝나고, 빌드도 빠릅니다.

## 구성

- 테마: [archie](https://github.com/athul/archie)를 git 서브모듈로 두고, 필요한 템플릿만 사이트 쪽 `layouts/`에서 덮어씁니다.
- 메인: 90년대 웹처럼 흰 배경, 고정폭 글꼴, 파란 밑줄 링크.
- 화면 모드: 왼쪽의 **Not boring**을 누르면 CRT 터미널 화면으로 바뀝니다.
- 배포: `main`에 푸시하면 GitHub Actions가 빌드해 `gh-pages` 브랜치에 올립니다.

```toml
[params]
  categories = ["Backend", "Database", "DevOps", "AI·LLM", "Embedded", "Debugging"]
```
