---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
# 메인 섹션 분류. hugo.toml의 params.categories 중 하나를 쓴다.
categories: ["Backend"]
tags: []
# 메인 카드에 보일 한두 줄 소개. 비우면 본문 앞부분을 잘라 쓴다.
description: ""
# 메인 카드에 코드 조각을 붙이고 싶을 때만 채운다.
# snippetLang: "sql"
# snippet: |
#   SELECT 1;
---
