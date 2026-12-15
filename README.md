# Dust

https://birdust.github.io

Hugo + [archie](https://github.com/athul/archie) 테마로 만든 블로그입니다.
메인은 90년대 웹처럼 단순한 레이아웃, 글 페이지는 archie 스타일이고, **Not boring**을 누르면 CRT 터미널 화면으로 바뀝니다.

## 로컬 실행

```bash
git clone --recurse-submodules https://github.com/Birdust/Birdust.github.io.git
cd Birdust.github.io
hugo server -D
```

이미 클론했다면 테마 서브모듈을 받습니다.

```bash
git submodule update --init --recursive
```

Hugo extended 0.172 이상이 필요합니다.

## 글 쓰기

```bash
hugo new content posts/my-post.md
```

- `categories`: 메인에 섹션으로 보일 분류. `hugo.toml`의 `params.categories` 값 중 하나를 씁니다.
- `description`: 메인 카드에 보일 소개. 비우면 본문 앞부분을 씁니다.
- `snippet`, `snippetLang`: 메인 카드에 코드 조각을 붙일 때만 씁니다.
- 다 쓰면 `draft: true`를 지웁니다.

## 구조

| 경로 | 내용 |
|---|---|
| `hugo.toml` | 사이트 설정, 메인 사이드바 문구, 카테고리 순서 |
| `layouts/index.html` | 메인 (사이드바 + 2단 섹션) |
| `layouts/_default/single.html` | 글 페이지 |
| `layouts/partials/` | 상단 메뉴, 모드 토글, 푸터, 코드 조각 |
| `assets/css/dust.css` | archie 위에 얹는 스타일과 CRT 모드 |
| `static/js/mode.js` | Boring / Not boring 전환 (localStorage에 저장) |
| `static/js/screensaver.js` | 사이드바 화면보호기(튕겨 다니는 로고). 글자는 `hugo.toml`의 `params.screensaver` |
| `themes/archie` | 테마 (git 서브모듈, 직접 수정하지 않음) |

## 배포

`main`에 푸시하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해 `gh-pages` 브랜치에 올립니다. PR에서는 빌드만 확인합니다.
