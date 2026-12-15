---
title: "코드 하이라이트 예시"
date: 2026-12-05T09:00:00+09:00
categories: ["Dev"]
tags: ["example", "code"]
description: "코드 블록과 메인 카드의 코드 조각(snippet)을 보여 주는 예시 글입니다."
snippetLang: "python"
snippet: |
  def greet(name: str) -> str:
      return f"Hello, {name}!"

  print(greet("world"))
---

코드 블록이 어떻게 보이는지 확인하는 **예시 글**입니다.
front matter에 `snippet`을 적으면 메인 카드에도 코드 조각이 붙습니다.

## Python

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"
```

## JavaScript

```js
const greet = (name) => `Hello, ${name}!`;
console.log(greet("world"));
```

## Shell

```bash
hugo new content posts/my-post.md
hugo server -D
```
