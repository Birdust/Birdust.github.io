# 에이전트 작업 안내

이 저장소는 Hugo 블로그(Dust)입니다. 글을 쓰거나 고치기 전에 아래 문서를 먼저 읽습니다.

| 문서 | 내용 |
|---|---|
| `WRITING_GUIDE.md` | 글 지침. 문체 규칙 / 제목과 머리말 / 그림 / 사실 확인 / 고치는 절차 |
| `notes/<시리즈>.md` | 시리즈별 메모. 이름 바꾼 대응표 / 수치 출처 / 남은 수정 목록 |
| `README.md` | 로컬 실행 / 구조 / 배포 |

## 반드시 지킬 것

- 글 본문은 `WRITING_GUIDE.md`의 문체 규칙(따옴표 / 쉼표 / 가운뎃점 없음, 문장 이어 쓰기, 예고 문장 없음)을 따릅니다.
- 고친 뒤 `python3 tools/check_post.py <파일>`로 점검합니다.
- `draft: false`로 바꾸지 않습니다. 공개는 글쓴이가 정합니다.
- `main`에 바로 커밋하지 않습니다. 브랜치를 만들고 PR로 올립니다. `main`에 머지하면 GitHub Actions가 바로 공개 사이트에 배포합니다.
- 커밋 푸시 PR 머지는 글쓴이에게 묻고 합니다.
- `themes/archie`는 서브모듈이라 고치지 않습니다.

## 미리보기

```bash
hugo server -D --port 1313 --disableFastRender
```

브라우저는 `http://localhost:1313/`로 엽니다. `127.0.0.1`로 열면 글꼴이 CORS로 막힙니다.
다른 브랜치를 같이 띄워야 하면 `git worktree add`로 폴더를 따로 만들고 다른 포트(1314 등)를 씁니다.

## 진행 중인 작업 기록

작업을 넘길 때 이 표를 갱신합니다.

| 날짜 | 브랜치 | 상태 |
|---|---|---|
| 2026-12-16 | `post/index-series-edit` | 인덱스 시리즈 1~3편 교정 중. 문체 정리 / 그림 전부 Excalidraw로 다시 그림 / 남은 수정은 `notes/index-series.md` |
| 2026-12-16 | `main` | PR #9 목차 / PR #10 DVD 문장 삭제 머지 완료. 브랜치 정리 완료 |

그림 작업은 `WRITING_GUIDE.md` 5장을 따릅니다. 그림 원본은 `figures/` 내보내기 도구는 `tools/excalidraw/`에 있습니다.
