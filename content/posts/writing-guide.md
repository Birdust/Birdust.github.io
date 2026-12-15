---
title: "글 쓰는 법"
date: 2026-12-07T09:00:00+09:00
categories: ["Notes"]
tags: ["example", "guide"]
description: "front matter 항목과 새 글 만드는 방법을 정리한 예시 글입니다."
snippetLang: "yaml"
snippet: |
  title: "글 제목"
  categories: ["Dev"]
  tags: ["hugo"]
---

새 글은 아래 명령으로 만듭니다.

```bash
hugo new content posts/my-post.md
```

## front matter

```yaml
title: "글 제목"
date: 2026-12-07T09:00:00+09:00
draft: true            # 다 쓰면 지운다
categories: ["Dev"]    # hugo.toml의 params.categories 중 하나
tags: ["hugo"]
description: "메인 카드에 보일 소개"
snippetLang: "python"  # 메인 카드에 코드 조각을 붙일 때만
snippet: |
  print("hello")
```

- `categories`에 맞는 섹션 아래 카드로 보입니다.
- `description`을 비우면 본문 앞부분을 잘라 씁니다.
- 날짜가 지금보다 뒤면 빌드에서 빠지니 주의하세요.
