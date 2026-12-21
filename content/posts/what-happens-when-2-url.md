---
title: "google.com을 검색하면 생기는 일을 손끝에서부터 알아보기 (2) 주소창에 입력한 글자는 어떻게 주소가 될까?"
date: 2026-12-17T21:10:00+09:00
draft: false
categories: ["Dev"]
series: ["google.com을 검색하면 생기는 일을 손끝에서부터 알아보기"]
tags: ["URL", "퓨니코드", "HSTS", "브라우저", "크롬"]
description: "브라우저가 입력을 주소인지 검색어인지 판단하고 요청할 URL을 만드는 과정"
cover: "/images/what-happens-when/2-02-omnibox-flow.svg"   # 메인 카드 그림. 코드 조각(snippet)이 없을 때 보인다
---

> 면접 단골 질문인 주소창에 google.com을 입력하고 엔터를 누르면 무슨 일이 생기나를 [what-happens-when](https://github.com/alex/what-happens-when) 저장소를 따라 공부해 보는 시리즈입니다.
>
> 이 시리즈는 어찌 보면 간단한 주제를 바닥까지 파고듭니다. 읽다 보면 지나치게 깊이 들어가는 부분이 있을 수 있습니다.
>
> 2편은 엔터를 누른 뒤 브라우저가 주소창 글자로 요청할 URL을 만들기까지 정리했습니다.

## 1. 엔터 다음에 브라우저가 하는 일

엔터가 주소창에 도착하면 브라우저 손에는 `google.com`이라는 글자 열 개가 있습니다. 아직 네트워크로 나갈 수 있는 주소가 아니라서 브라우저는 몇 단계를 거쳐 이 글자를 요청할 URL로 바꿉니다.

![입력이 주소인지 검색어인지 가르고 스킴을 붙이고 파싱한 뒤 퓨니코드와 HSTS를 거쳐 https 주소가 되는 단계](/images/what-happens-when/2-02-omnibox-flow.svg)

## 2. 주소인가 검색어인가

크롬 주소창은 주소와 검색어를 한 칸에서 같이 받습니다. 그래서 엔터를 누르면 먼저 이 글자가 **주소인지 검색어인지** 가려야 하는데 크롬 코드에서는 `AutocompleteInput::Parse`가 이 일을 담당합니다. 결과는 네 가지 중 하나입니다.

| 결과 | 뜻 |
|---|---|
| `URL` | 주소로 보고 그 사이트로 간다 |
| `QUERY` | 검색어로 보고 검색 엔진에 보낸다 |
| `UNKNOWN` | 둘 다 될 수 있어서 기본은 검색하되 주소일 가능성도 남긴다 |
| `EMPTY` | 공백뿐이라 아무것도 안 한다 |

호스트 자리에 공백이 있으면 여러 단어로 된 검색어로 보고 `2.5`처럼 숫자 두세 개를 점으로 이은 건 IP 주소보다 계산식이나 버전 번호일 가능성이 높다고 보고 검색어로 봅니다.

끝에 `/`를 붙이면 주소로 보고 `google`처럼 한 단어만 입력하면 사내망 주소일 수도 있지만 검색일 가능성이 더 높다고 `UNKNOWN`으로 둡니다.

![스킴과 공백과 숫자 모양과 슬래시와 최상위 도메인을 차례로 보고 URL과 QUERY와 UNKNOWN으로 나누는 판정 흐름](/images/what-happens-when/2-03-classify.svg)

`google.com`이 주소로 판정되는 결정적인 이유는 **`.com`이 알려진 최상위 도메인**이기 때문입니다. 크롬은 공개 접미사 목록(Public Suffix List)으로 마지막 조각이 실제로 쓰이는 도메인인지 확인하고 알려진 도메인이면 주소라고 봅니다. 몇 가지 입력을 넣으면 이렇게 갈립니다.

| 입력 | 판정 | 이유 |
|---|---|---|
| `google.com` | `URL` | 알려진 최상위 도메인 |
| `google` | `UNKNOWN` | 한 단어 |
| `google.com 검색` | `QUERY` | 호스트 자리에 공백 |
| `2.5` | `QUERY` | 숫자 두 개를 점으로 이음 |
| `8.8.8.8` | `URL` | IPv4 주소 |
| `intranet/` | `URL` | 끝에 슬래시 |
| `localhost:8080` | `URL` | localhost와 포트 |
| `foo.zzz` | `UNKNOWN` | 처음 보는 최상위 도메인 |
| `https://foo.zzz` | `URL` | 스킴을 직접 적음 |

`foo.zzz`처럼 처음 보는 최상위 도메인은 `UNKNOWN`이지만 `https://`를 붙이면 바로 `URL`이 됩니다. 사용자가 스킴을 직접 적었다면 주소라는 뜻이 분명하기 때문입니다.

검색어로 판정되면 브라우저는 기본 검색 엔진의 주소 틀에 검색어를 끼워 넣습니다. 저장소에는 주소창에서 왔다는 표시를 덧붙인다고 나오는데 크롬의 구글 검색 주소에는 `sourceid=chrome`과 `ie=UTF-8` 같은 값이 붙습니다.

검색어는 그대로 들어가지 않고 **퍼센트 인코딩**됩니다. 한글은 UTF-8 바이트마다 `%EA`처럼 바뀌고 공백은 `%20`이 됩니다.

```text
https://www.google.com/search?q=google.com%EC%9D%84%20%EA%B2%80%EC%83%89%ED%95%98%EB%A9%B4&sourceid=chrome&ie=UTF-8
```

![한글 을이 UTF-8 세 바이트 EC 9D 84가 되고 바이트마다 퍼센트가 붙어 검색 주소 틀의 q 자리에 들어가는 그림](/images/what-happens-when/2-04-percent.svg)

## 3. 스킴이 없는 주소

주소로 판정된 `google.com`에는 아직 **스킴**이 없습니다. 스킴은 `https`처럼 어떤 방식으로 가져올지를 정하는 맨 앞부분인데 웹 표준 URL 파서에 `google.com`만 넣으면 아예 URL이 아니라고 거절합니다. Node.js의 `URL`은 표준 파서를 따르므로 바로 확인할 수 있습니다.

```js
new URL("google.com")         // TypeError: Invalid URL (ERR_INVALID_URL)
new URL("http://google.com")  // http://google.com/
```

그래서 스킴을 붙이는 건 URL 파서가 아니라 **주소창이 하는 일**입니다. 크롬은 2021년 크롬 90부터 스킴 없이 입력한 주소에 **https를 먼저** 붙여서 시도하고 https 연결이 실패할 때만 http로 돌아갑니다.

2023년 크롬 115부터는 한 걸음 더 나가서 링크로 들어간 http 주소도 https로 바꿔서 먼저 시도합니다(HTTPS Upgrades). https 시도가 3초 안에 안 되면 http로 돌아가고 그 사이트는 7일 동안 다시 바꾸지 않습니다. 주소창에 `http://`를 직접 적으면 바꾸지 않습니다.

![스킴 없는 google.com에 https를 먼저 붙여 시도하고 실패할 때만 http로 돌아가는 흐름](/images/what-happens-when/2-05-https-first.svg)

## 4. URL을 조각으로 나누기

스킴이 붙은 주소는 이제 URL 파서가 조각으로 나눕니다. 이 시리즈의 원 저장소에서는 이 단계를 프로토콜이 http이고 자원이 `/`라는 두 줄로 정의하지만 실제 URL에는 조각이 더 많습니다.

![https 스킴과 www.google.com 호스트와 443 포트와 search 경로와 q 쿼리와 top 조각으로 나뉜 URL](/images/what-happens-when/2-01-url-parts.svg)

파서는 나누면서 **정규화**도 합니다. 같은 곳을 가리키는 주소가 여러 형태로 쓰일 수 있어서 하나의 형태로 맞추는 것입니다. Node.js로 몇 개를 넣어 보았습니다.

```text
"HTTPS://Google.COM:443/a/./b/../c?q=검색 어#top" -> https://google.com/a/c?q=%EA%B2%80%EC%83%89%20%EC%96%B4#top
"http://0x7f.1/"                                -> http://127.0.0.1/
"http://192.168.0.1."                           -> http://192.168.0.1/
```

첫 줄에서 일어난 일을 풀면 이렇습니다.

- 스킴과 호스트는 대소문자를 구분하지 않아서 소문자로 바뀝니다.
- https의 기본 포트가 443이라 `:443`은 빠집니다.
- 경로의 `.`은 지금 폴더이고 `..`은 위 폴더라서 `/a/./b/../c`는 `/a/c`가 됩니다.
- 쿼리의 한글과 공백은 퍼센트 인코딩됩니다.

`0x7f.1`이 `127.0.0.1`이 되는데 IPv4 주소를 16진수로 적거나 뒤쪽 칸을 합쳐서 적던 옛날 방식을 표준이 아직 받아 주기 때문입니다. `0x7f`가 127이고 남은 `1`이 나머지 세 바이트를 한꺼번에 채웁니다.

그래서 `127.256`은 `127.0.0.256`이 아니라 `127.0.1.0`이 됩니다.

![0x7f.1은 첫 바이트 127과 세 바이트짜리 수 1인 00 00 01이 되어 127.0.0.1이고 127.256은 첫 바이트 127과 세 바이트짜리 수 256인 00 01 00이 되어 127.0.1.0이다](/images/what-happens-when/2-08-ipv4-short.svg)

## 5. 퓨니코드: 한글 도메인을 ASCII로

DNS는 원래 영문자와 숫자와 하이픈만 쓰도록 만들어졌습니다. 그래서 `한국.kr` 같은 **국제화 도메인 이름**(IDN)은 요청을 보내기 전에 ASCII로 바꿔야 하고 이때 쓰는 방식이 **퓨니코드**(Punycode)입니다. 바뀐 이름 앞에는 `xn--`이 붙습니다.

```text
"https://한국.kr/"     -> https://xn--3e0b707e.kr/
"https://bücher.de"   -> https://xn--bcher-kva.de/
```

`bücher`가 `bcher-kva`가 되는 원리는 RFC 3492에 있는데요 먼저 ASCII 글자만 순서대로 앞에 적고 `-`를 붙입니다.

그다음 빠진 글자 하나하나를 **어떤 글자가 몇 번째 자리에 들어가는지를 숫자 하나로 합친 값**(델타)으로 바꾸고 이 숫자를 36진수 비슷한 가변 길이 문자로 적습니다. `ü`는 델타가 745이고 이걸 적은 문자가 `kva`입니다.

`ü`의 델타 745는 손으로도 맞춰 볼 수 있습니다. `ü`는 코드 포인트 252이고 시작값 128과의 차이가 124입니다.

이 글자가 들어갈 수 있는 자리는 `bcher` 다섯 글자 사이사이와 양끝이라 여섯 곳이므로 124에 6을 곱하면 744이고 `b` 다음 두 번째 자리라서 1을 더해 745가 됩니다. **글자 종류와 자리를 숫자 하나로 합친 값**이라는 게 이런 뜻입니다.

![bücher에서 ASCII 글자 bcher를 먼저 적고 ü의 델타 745를 kva로 바꿔 xn--bcher-kva가 되는 그림](/images/what-happens-when/2-06-punycode.svg)

### 이게 무슨 소리죠?

이해가 안 됩니다. 조금 더 풀어서 설명해 보겠습니다.

`한국`은 `국`(U+AD6D)이 `한`(U+D55C)보다 코드 포인트가 작아서 `국`이 먼저 적힙니다. 퓨니코드는 글자를 나온 순서가 아니라 **코드 포인트가 작은 순서**로 적고 매번 앞에서 적은 값과의 차이만 적어서 길이를 줄입니다.

**코드 포인트**는 유니코드가 글자마다 붙인 번호입니다. `국`은 44397번(16진수 AD6D)이고 `한`은 54620번(16진수 D55C)입니다. 퓨니코드는 이 번호를 숫자로 적고 그 숫자를 다시 영문자와 숫자로 바꿔 씁니다.

번호를 그대로 적으면 숫자가 큽니다. 그래서 작은 번호의 글자부터 적고 다음 글자는 앞 글자와의 차이만 적습니다. `국`은 시작값 128에서 44269만큼 올라간 번호이고 `한`은 `국`에서 10223만 더 올라가면 됩니다. 순서를 작은 번호부터 맞춰 두면 차이가 늘 양수이고 작아서 적는 글자도 짧아집니다.

그런데 순서를 바꿔 적으면 원래 어느 자리에 있던 글자인지 잃어버립니다. 그래서 숫자 하나에 **올라갈 번호**와 **들어갈 자리**를 같이 담습니다.

```text
델타 = 올라갈 번호 × 들어갈 수 있는 자리 수 + 들어갈 자리 번호

국  아직 글자가 없어서 자리는 한 곳
    44269 × 1 + 0 = 44269           -> 3e0b
한  국 앞과 국 뒤 두 곳 중 앞(0번 자리)
    10223 × 2 + 0 = 20446
    앞 글자를 넣은 다음 자리부터 이어 세서 1을 뺀 20445를 적는다 -> 707e
```

![한국은 나온 순서인 한 국이 아니라 코드 포인트가 작은 국 U+AD6D부터 델타 44269를 3e0b로 적고 한 U+D55C는 국과의 차이와 자리를 합친 델타 20445를 707e로 적어 xn--3e0b707e가 된다](/images/what-happens-when/2-09-punycode-order.svg)

읽는 쪽은 이 계산을 나눗셈으로 거꾸로 풉니다. 몫은 번호를 얼마나 올릴지이고 나머지는 몇 번째 자리에 끼울지입니다.

```text
3e0b = 44269   44269 ÷ 1 = 몫 44269 나머지 0
               128 + 44269 = 44397 = 국   0번 자리에 넣기   -> 국
707e = 20445   이어 센 1을 더해 20446 ÷ 2 = 몫 10223 나머지 0
               44397 + 10223 = 54620 = 한   0번 자리에 넣기 -> 한국
```

나머지가 1이었다면 `한`이 `국` 뒤에 들어가 `국한`이 됐을 것입니다. 적는 순서는 번호 순서여도 자리는 나머지에 남아 있어서 원래 단어를 그대로 되살릴 수 있습니다.

퓨니코드에는 보안 문제도 따라옵니다. 키릴 문자 `а`는 라틴 문자 `a`와 똑같이 생겼지만 다른 글자라서 이걸로 은행 도메인과 똑같이 보이는 가짜 도메인을 만들 수 있습니다. 그래서 크롬은 여러 문자 체계가 섞였거나 헷갈리는 글자가 들어간 도메인은 주소창에 원래 글자 대신 `xn--`로 시작하는 퓨니코드를 그대로 보여 줍니다.

## 6. HSTS 목록 확인

이제 남은 질문은 이 사이트에 **http로 가도 되는가**입니다. HSTS(HTTP Strict Transport Security)는 사이트가 앞으로 https로만 접속해 달라고 브라우저에 알려 두는 방법입니다. 사이트가 https 응답에 이런 헤더를 실어 보내면 브라우저는 정해진 기간 동안 그 사이트에 http로 가지 않습니다.

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

`max-age`는 기억할 시간(초)이고 31536000초는 1년입니다. `includeSubDomains`가 있으면 하위 도메인까지 같은 규칙을 씁니다.

그런데 이 헤더에는 빈틈이 하나 있습니다. 헤더를 받으려면 **한 번은 접속**해야 하고 그 첫 접속이 http라면 중간에서 누가 가로채 https로 넘어가지 못하게 막을 수 있습니다.

이게 저장소가 말하는 다운그레이드 공격입니다. 그래서 브라우저는 https로만 접속해야 하는 사이트 목록을 **아예 실행 파일 안에 넣어서** 배포하는데 이게 HSTS 프리로드 목록입니다.

![헤더만 있으면 첫 http 접속을 가로챌 수 있고 프리로드 목록이 있으면 첫 접속부터 https로 가는 것을 비교한 그림](/images/what-happens-when/2-07-hsts.svg)

`google.com`이 이 목록에 어떻게 들어 있는지 크롬 소스에서 찾아보았습니다. 크롬 55 시절 목록에는 `google.com` 항목이 하위 도메인 포함과 인증서 고정(pins)으로만 들어 있고 https 강제(`force-https`)는 없었습니다.

구글은 2016년에야 `www.google.com`에 HSTS 헤더를 켰다고 보안 블로그에 적었는데 구글처럼 오래되고 하위 서비스가 많은 도메인은 http로만 되는 곳을 모두 정리해야 해서 오래 걸렸다고 합니다.

지금은 3절의 https 먼저 시도가 있어서 프리로드 목록에 없는 사이트도 대부분 https로 시작합니다. 프리로드 목록의 의미는 https 시도가 실패해도 **http로 돌아가지 않는다**는 데 있습니다.

## 7. 정리

주소창에 입력한 글자는 그대로 요청이 되지 않습니다. 브라우저는 먼저 주소인지 검색어인지 가르고 주소라면 스킴을 붙이고 URL 파서가 조각으로 나누며 정규화하고 호스트를 퓨니코드로 바꾸고 HSTS 목록을 확인한 뒤에야 `https://google.com/`이라는 요청할 주소를 얻습니다.

주소와 검색어를 가르는 기준은 생각보다 단순해서 알려진 최상위 도메인인지와 공백과 슬래시와 숫자 모양을 봅니다. 사내 주소처럼 애매한 이름을 주소로 열고 싶으면 끝에 `/`를 붙이거나 `http://`를 직접 적으면 됩니다.

## 참고

- [alex/what-happens-when](https://github.com/alex/what-happens-when)
- [autocomplete_input.cc (Chromium)](https://chromium.googlesource.com/chromium/src/+/lkgr/components/omnibox/browser/autocomplete_input.cc)
- [URL Standard (WHATWG)](https://url.spec.whatwg.org/)
- [RFC 3492 Punycode](https://www.rfc-editor.org/rfc/rfc3492)
- [Internationalized Domain Names in Google Chrome](https://chromium.googlesource.com/chromium/src/+/main/docs/idn.md)
- [A safer default for navigation: HTTPS (Chromium Blog)](https://blog.chromium.org/2021/03/)
- [Intent to Ship: HTTPS Upgrades](https://groups.google.com/a/chromium.org/g/blink-dev/c/cAS525en8XE)
- [RFC 6797 HTTP Strict Transport Security](https://www.rfc-editor.org/rfc/rfc6797)
- [transport_security_state_static.json (Chromium 55)](https://chromium.googlesource.com/chromium/src/+/55.0.2883.59/net/http/transport_security_state_static.json)
- [Bringing HSTS to www.google.com (Google Security Blog)](https://security.googleblog.com/2016/07/bringing-hsts-to-wwwgooglecom.html)
