---
title: "google.com을 검색하면 생기는 일을 손끝에서부터 알아보기 (1) 키를 누르고 주소가 되기까지"
date: 2026-12-17T21:00:00+09:00
draft: false
aliases: ["/posts/what-happens-when-2-url/"]
categories: ["Dev"]
series: ["google.com을 검색하면 생기는 일을 손끝에서부터 알아보기"]
tags: ["키보드", "자동완성", "URL", "퓨니코드", "크롬"]
description: "g 키 하나가 주소창 글자가 되고 자동완성이 google.com을 맞힌 뒤 엔터를 누르면 요청할 URL이 되기까지"
cover: "/images/what-happens-when/06-providers.svg"   # 메인 카드 그림. 코드 조각(snippet)이 없을 때 보인다
---

> 면접 단골 질문인 주소창에 google.com을 입력하고 엔터를 누르면 무슨 일이 생기나를 [what-happens-when](https://github.com/alex/what-happens-when) 저장소를 따라 공부해 보는 시리즈입니다.
>
> 이 시리즈는 어찌 보면 간단한 주제를 바닥까지 파고듭니다. 읽다 보면 지나치게 깊이 들어가는 부분이 있을 수 있습니다. 1편은 키 하나를 누른 순간부터 자동완성이 google.com을 맞히고 엔터를 누른 뒤 요청할 URL이 되기까지 정리했습니다.

## 1. 출발점: g를 누르면 생기는 일

주소창을 누르고 `g`를 입력하면 주소창에 `g`가 찍히고 바로 아래에 google.com이 후보로 뜹니다. 눈으로 보면 한순간인데 손가락이 키를 누른 순간과 화면에 `g`가 보이는 순간 사이에는 무슨 일이 있을까요?

![키 스위치에서 키보드 회로와 USB 또는 PS/2를 거쳐 운영체제와 크롬까지 키가 넘어가는 차례](/images/what-happens-when/02-key-path.svg)

### 키보드 안에서

키를 끝까지 누르면 키 아래의 스위치가 붙으면서 회로가 닫히고 키보드 안의 작은 회로가 이걸 알아챕니다. 스위치는 붙는 순간 아주 짧게 붙었다 떨어졌다를 반복하기 때문에 회로는 이 떨림을 걸러서 한 번 눌린 것으로 정리하고 어떤 키인지를 **키 코드**라는 숫자로 바꿉니다.

여기서 중요한 점은 키보드가 글자를 모른다는 것입니다. 키보드는 몇 번째 키가 눌렸는지만 알고 그 숫자가 `g`가 될지 `ㅎ`이 될지는 나중에 운영체제가 키보드 배열을 보고 정합니다.

![G 키는 늘 0x0A를 보내고 운영체제 설정이 영문이면 g / 영문과 Shift면 G / 한글 두벌식이면 ㅎ / 드보락 배열이면 i가 되며 브라우저에서는 event.code가 KeyG로 그대로이고 event.key가 글자로 바뀐다](/images/what-happens-when/11-key-layout.svg)

### 컴퓨터로 넘어가는 두 가지 방법

요즘 키보드는 대부분 USB로 연결됩니다. USB 키보드는 키가 눌려도 컴퓨터에 먼저 알리지 못합니다.

컴퓨터 쪽 USB 컨트롤러가 10ms쯤마다 키보드에 눌린 키가 있는지 묻고 그때 키보드가 답합니다. 이렇게 주기적으로 물어보는 방식을 **폴링**(polling)이라고 합니다.

가져오는 값은 `G`라는 글자가 아니라 키보드의 지금 상태를 담은 8바이트짜리 표입니다. 첫 바이트는 Shift나 Ctrl 같은 조합키가 눌렸는지를 비트로 담고 셋째 바이트부터 여섯 칸에는 지금 눌려 있는 키 번호가 최대 6개 들어갑니다.

USB에서 G의 번호는 `0x0A`입니다.

![G 키를 누르면 8바이트 상태표의 셋째 칸이 00에서 0A로 바뀌고 컨트롤러가 가져온 표를 드라이버가 직전 표와 비교해 G 눌림으로 바꾼 뒤 스캔코드 0x22를 거쳐 WM_KEYDOWN이 되는 흐름](/images/what-happens-when/10-usb-report.svg)

컨트롤러는 받은 표를 메모리에 써 두고 CPU에 다 받았다고 알립니다. 그러면 키보드 드라이버가 새 표를 직전 표와 비교해서 없던 `0x0A`가 생겼으면 G 눌림으로 보고 있던 게 사라졌으면 G 뗌으로 봅니다.

계속 들어오는 상태표를 눌림과 뗌이라는 사건으로 바꾸는 게 드라이버의 일입니다. 그다음 USB 키 번호를 운영체제가 쓰는 스캔코드로 바꾸는데 윈도우에서 G는 `0x22`입니다.

윈도우는 이 사건을 커널의 입력 전담 스레드가 받아 시스템 메시지 큐에 `WM_KEYDOWN`으로 넣습니다.

USB도 결국 CPU를 부르긴 합니다. 다만 컨트롤러가 먼저 키보드에 묻고 표를 받은 다음에 부릅니다.

옛날 PS/2 키보드는 반대로 키보드가 먼저 CPU를 부릅니다. 이걸 **인터럽트**라고 하는데 CPU는 하던 일을 잠깐 멈추고 미리 정해 둔 표에서 이 신호를 처리할 커널 함수를 찾아 실행합니다.

## 2. 운영체제에서 크롬 주소창까지

운영체제는 키 코드를 받으면 지금 입력을 받고 있는 창을 고르고 그 창에 키를 넘겨줍니다. 넘겨주는 모양은 운영체제마다 이름이 다른데 윈도우는 `WM_KEYDOWN`이라는 메시지를 보내고 macOS는 WindowServer가 `KeyDown` 이벤트(NSEvent)를 앱에 보내며 리눅스의 X 서버는 키 코드를 키보드 배열에 맞는 글자로 바꿔서 창에 전달합니다.

이름은 달라도 셋 다 결국 지금 입력을 받는 창인 크롬에 도착합니다.

### 메시지 루프

스레드는 자기 큐에서 메시지를 꺼내 처리하는 반복문을 돌리는데 이걸 **메시지 루프**라고 합니다.

```cpp
MSG msg;
BOOL ret;
while ((ret = GetMessage(&msg, nullptr, 0, 0)) != 0) {
    if (ret == -1) break;     // 오류
    TranslateMessage(&msg);   // WM_KEYDOWN을 보고 WM_CHAR를 하나 더 넣는다
    DispatchMessage(&msg);    // msg.hwnd 창의 WindowProc을 부른다
}
```

`GetMessage`는 큐가 비어 있으면 메시지가 올 때까지 **기다립니다.** 그래서 아무것도 안 하는 프로그램은 CPU를 쓰지 않고 잠들어 있다가 키를 누르는 순간 깨어납니다. 프로그램을 끝낼 때는 `WM_QUIT`이 오면 `GetMessage`가 0을 돌려주고 반복문이 끝납니다.

### 글자를 만드는 TranslateMessage

`WM_KEYDOWN`에는 가상 키 코드만 있고 **글자는 없습니다.** `TranslateMessage`가 지금 키보드 배열과 Shift 상태로 글자를 계산해 `WM_CHAR`를 큐에 하나 더 넣어 줘야 비로소 `g`라는 글자(`0x67`)가 생깁니다. Shift를 누른 채였다면 같은 `WM_KEYDOWN 0x47`에서 `WM_CHAR 0x47`인 `G`가 나옵니다.

![g를 한 번 누르고 뗄 때 WM_KEYDOWN과 WM_CHAR와 WM_KEYUP이 차례로 창 함수에 도착하는 순서](/images/what-happens-when/05-g-messages.svg)

그래서 `g` 한 번을 누르고 떼면 창 함수는 `WM_KEYDOWN`과 `WM_CHAR`와 `WM_KEYUP` 세 통을 받고 입력칸에 글자를 넣는 건 가운데 `WM_CHAR`입니다. 한글처럼 조합해서 입력할 때는 입력기가 키를 먼저 가져가서 `WM_KEYDOWN`의 가상 키 코드가 `VK_PROCESSKEY`로 바뀌고 조합 중인 글자는 `WM_IME_COMPOSITION` 같은 입력기 메시지로 따로 옵니다.

### macOS와 리눅스

macOS에서는 **WindowServer** 프로세스가 키를 받아 지금 앞에 있는 앱으로 보내고 앱의 이벤트 루프가 `NSEvent`로 꺼내 **키 윈도우**의 **첫 응답자**(first responder)에게 `keyDown:`으로 넘깁니다. 첫 응답자는 지금 키 입력을 받을 화면 요소이고 여기서는 주소창입니다.

리눅스의 X11에서는 X 서버가 키를 **포커스를 가진 창의 프로그램**에 보내고 프로그램이 키맵으로 `g`를 찾습니다. 저장소는 X 서버가 창 관리자에게 보내고 창 관리자가 다시 창에 보낸다고 적었는데 창 관리자는 누구에게 포커스를 줄지 정하는 쪽이고 키 이벤트는 X 서버가 프로그램에 바로 보냅니다. Wayland에서는 컴포지터가 이 일을 담당합니다.

![윈도우는 입력 전담 스레드 / 스레드 메시지 큐 / GetMessage 반복문 / 포커스 가진 창 순서이고 macOS는 WindowServer / 앱 이벤트 큐 / NSApplication 이벤트 루프 / 키 윈도우의 첫 응답자 순서이며 리눅스 X11은 X 서버 / 프로그램 이벤트 큐 / XNextEvent 반복문 / 포커스 가진 창 순서로 셋 다 반복문으로 꺼내 한 곳으로만 보낸다](/images/what-happens-when/12-os-compare.svg)

운영체제마다 이름은 달라도 **키는 포커스를 가진 곳 하나로만 간다**는 점과 **앱이 반복문으로 이벤트를 꺼내 간다**는 점은 같습니다.

### 크롬 주소창

저장소는 포커스를 가진 창이 윈도우의 에디트 컨트롤이라고 적었는데 크롬 주소창은 윈도우 기본 입력칸이 아니라 크롬이 직접 그리는 뷰(`OmniboxViewViews`)입니다. 윈도우가 아는 건 크롬 창 하나뿐이고 그 창의 `WindowProc`이 메시지를 받으면 크롬이 알아서 안쪽의 주소창으로 나눠 줍니다.

크롬 문서의 키 이벤트 흐름을 정리하면 이렇습니다.

1. 운영체제 메시지를 플랫폼과 상관없는 `ui::KeyEvent`로 바꿉니다.
2. 한글처럼 조합해서 입력하는 경우를 위해 **입력기**(IME)에 먼저 보내고 입력기가 쓰면 여기서 끝납니다.
3. `Ctrl+T` 같은 단축키인지 `FocusManager`가 확인합니다.
4. 아니면 지금 포커스를 가진 뷰인 주소창이 받습니다.

주소창에 포커스가 있는 동안 키는 **웹 페이지에 전혀 가지 않습니다.** 웹 페이지를 그리는 렌더러 프로세스에 키가 가는 건 포커스가 페이지 안에 있을 때뿐이고 그때도 `Ctrl+T` 같은 브라우저 단축키는 페이지에 넘기지 않습니다.

## 3. g 한 글자로 google.com을 맞히는 법

### 키 하나마다 처음부터

주소창 글자가 바뀌면 크롬은 `AutocompleteController`에 지금 입력으로 후보를 다시 찾으라고 합니다. 이 컨트롤러가 자동완성의 중심이고 실제로 후보를 찾는 건 그 아래에 있는 여러 **provider**입니다. 컨트롤러는 입력을 provider 모두에게 나눠 주고 provider가 후보를 내놓으면 합쳐서 하나의 목록으로 만듭니다.

![AutocompleteController가 동기 provider와 비동기 provider에게 후보를 묻고 점수로 정렬해 드롭다운과 기본 후보를 만드는 흐름](/images/what-happens-when/06-providers.svg)

### 동기와 비동기

provider마다 응답하는 속도가 다릅니다. 메모리에서 찾는 provider는 바로 응답하고 검색어 추천처럼 서버에 요청해야 하는 provider는 나중에 응답합니다. 그래서 컨트롤러는 **동기 단계**에서 바로 나온 결과로 목록을 먼저 그리고 늦게 온 결과가 도착할 때마다 목록을 고칩니다.

![g를 입력하면 HistoryQuick 메모리 색인 / HistoryURL 작은 기록 DB / Bookmark와 Shortcuts가 동기로 바로 응답해 목록을 먼저 그리고 기록 전용 스레드의 HistoryURL 전체 기록 DB와 Search 서버 검색어 추천이 비동기로 늦게 와서 그때마다 목록을 고친다](/images/what-happens-when/14-sync-async.svg)

### 점수로 줄 세우기

provider는 후보마다 **관련도 점수**를 붙여서 내놓고 컨트롤러는 이 점수로 줄을 세웁니다. 소스 주석에 입력 종류별 점수표가 있는데 `g` 한 글자처럼 주소인지 검색어인지 알 수 없는 입력(`UNKNOWN`)의 표 일부는 이렇습니다.

| 후보 | 점수 |
|---|---|
| 방문 기록 중 인라인 자동완성할 만한 주소 | 1410 이상 |
| 입력 그대로 검색 | 1300 |
| 입력 그대로를 주소로 본 기록 후보 | 1200 이상 |
| 북마크 접두어 일치 | 900 안팎 |
| 서버가 준 검색어 추천 | 600 이상 |

이 표의 점수가 정확하지는 않지만 **자주 직접 입력해 본 주소가 입력 그대로 검색보다 위**에 있다는 것은 알 수 있습니다.

이 점수대로 줄을 세우면 `g` 한 글자일 때 후보는 아래처럼 됩니다. 방문 기록은 예를 들려고 정한 값인데 google.com은 직접 12번 입력했고 github.com은 3번 입력했고 gmail.com은 방문만 25번 하고 직접 입력한 적은 없다고 놓았습니다.

![g 한 글자일 때 google.com과 github.com과 g 검색과 북마크와 gmail.com의 점수를 막대로 비교한 그림](/images/what-happens-when/07-scores.svg)

맨 위에 선 후보가 **기본 후보**(default match)이고 이 상태에서 엔터를 누르면 기본 후보로 갑니다. gmail.com은 방문은 25번 했지만 직접 입력한 적이 없어서 900점에 머물렀고 google.com과 github.com은 둘 다 직접 입력해 본 주소라 1410점대로 올라갔는데 더 많이 입력한 google.com이 조금 더 높습니다.

방문 기록이 하나도 없는 새 프로필이면 결과가 달라집니다. 인라인으로 채울 기록이 없으니 입력 그대로 검색이 1300점으로 맨 위에 섭니다.

이때는 `g`를 입력하고 바로 엔터를 누르면 google.com이 아니라 **g를 검색**합니다. 같은 키를 눌러도 결과가 사람마다 다른 이유가 이 점수 차이입니다.

### 인라인 자동완성

기본 후보가 지금 입력한 글자로 시작하는 주소면 주소창은 나머지 글자를 **선택된 상태로** 채웁니다. 이게 인라인 자동완성이고 `g`만 입력했는데 `oogle.com`이 파랗게 채워지는 그 모습입니다.

![g를 입력하면 oogle.com이 선택된 채로 채워지고 o를 입력하면 이어가고 다른 글자나 지우기에서는 채우지 않는 모습](/images/what-happens-when/08-inline.svg)

채운 부분이 선택된 상태라서 다음 글자가 선택된 첫 글자와 같으면 자연스럽게 이어 가고 다르면 선택 부분이 덮여서 사라집니다. 그래서 사용자는 자동완성을 무시하고 계속 입력해도 불편하지 않고 맞으면 엔터만 누르면 됩니다.

### 열 번 다시 돌기

키를 하나 입력할 때마다 컨트롤러는 이 과정을 처음부터 다시 합니다. google.com을 한 글자씩 입력하면 매번 후보를 새로 찾고 채우는 부분만 한 글자씩 줄어듭니다.

![google.com을 한 글자씩 입력할 때마다 내가 입력한 글자와 크롬이 인라인으로 채운 부분이 바뀌는 열 번의 모습](/images/what-happens-when/09-retype.svg)

google.com을 다 입력할 동안 자동완성은 열 번 돌아갑니다.


## 4. 엔터 다음에 브라우저가 하는 일

엔터가 주소창에 도착하면 브라우저 손에는 `google.com`이라는 글자 열 개가 있습니다. 아직 네트워크로 나갈 수 있는 주소가 아니라서 브라우저는 몇 단계를 거쳐 이 글자를 요청할 URL로 바꿉니다.

![입력이 주소인지 검색어인지 가르고 스킴을 붙이고 파싱한 뒤 퓨니코드와 HSTS를 거쳐 https 주소가 되는 단계](/images/what-happens-when/2-02-omnibox-flow.svg)

## 5. 주소인가 검색어인가

크롬 주소창은 주소와 검색어를 한 칸에서 같이 받습니다. 그래서 엔터를 누르면 먼저 이 글자가 **주소인지 검색어인지** 가려야 하는데 크롬 코드에서는 `AutocompleteInput::Parse`가 이 일을 담당합니다. 결과는 주소로 보는 `URL` / 검색어로 보는 `QUERY` / 둘 다 될 수 있는 `UNKNOWN` 중 하나입니다.

![스킴과 공백과 숫자 모양과 슬래시와 최상위 도메인을 차례로 보고 URL과 QUERY와 UNKNOWN으로 나누는 판정 흐름](/images/what-happens-when/2-03-classify.svg)

`google.com`이 주소로 판정되는 결정적인 이유는 **`.com`이 알려진 최상위 도메인**이기 때문입니다. 크롬은 공개 접미사 목록(Public Suffix List)으로 마지막 조각이 실제로 쓰이는 도메인인지 확인하고 알려진 도메인이면 주소라고 봅니다.

검색어로 판정되면 브라우저는 기본 검색 엔진의 주소 틀에 검색어를 끼워 넣습니다. 저장소에는 주소창에서 왔다는 표시를 덧붙인다고 나오는데 크롬의 구글 검색 주소에는 `sourceid=chrome`과 `ie=UTF-8` 같은 값이 붙습니다.

검색어는 그대로 들어가지 않고 **퍼센트 인코딩**됩니다. 한글은 UTF-8 바이트마다 `%EA`처럼 바뀌고 공백은 `%20`이 됩니다.

![한글 을이 UTF-8 세 바이트 EC 9D 84가 되고 바이트마다 퍼센트가 붙어 검색 주소 틀의 q 자리에 들어가는 그림](/images/what-happens-when/2-04-percent.svg)

## 6. 스킴이 없는 주소

주소로 판정된 `google.com`에는 아직 **스킴**이 없습니다. 스킴은 `https`처럼 어떤 방식으로 가져올지를 정하는 맨 앞부분인데 웹 표준 URL 파서에 `google.com`만 넣으면 아예 URL이 아니라고 거절합니다. Node.js의 `URL`은 표준 파서를 따르므로 바로 확인할 수 있습니다.

```js
new URL("google.com")         // TypeError: Invalid URL (ERR_INVALID_URL)
new URL("http://google.com")  // http://google.com/
```

그래서 스킴을 붙이는 건 URL 파서가 아니라 **주소창이 하는 일**입니다. 크롬은 2021년 크롬 90부터 스킴 없이 입력한 주소에 **https를 먼저** 붙여서 시도하고 https 연결이 실패할 때만 http로 돌아갑니다.

2023년 크롬 115부터는 한 걸음 더 나가서 링크로 들어간 http 주소도 https로 바꿔서 먼저 시도합니다(HTTPS Upgrades). https 시도가 3초 안에 안 되면 http로 돌아가고 그 사이트는 7일 동안 다시 바꾸지 않습니다. 주소창에 `http://`를 직접 적으면 바꾸지 않습니다.

![스킴 없는 google.com에 https를 먼저 붙여 시도하고 실패할 때만 http로 돌아가는 흐름](/images/what-happens-when/2-05-https-first.svg)

## 7. URL을 조각으로 나누기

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

## 8. 퓨니코드: 한글 도메인을 ASCII로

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

## 9. HSTS 목록 확인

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

지금은 6절의 https 먼저 시도가 있어서 프리로드 목록에 없는 사이트도 대부분 https로 시작합니다. 프리로드 목록의 의미는 https 시도가 실패해도 **http로 돌아가지 않는다**는 데 있습니다.

## 10. 정리

키보드는 글자를 모르고 몇 번째 키인지만 알려 주며 글자는 운영체제의 키보드 배열이 정합니다. 윈도우에서는 앱의 메시지 루프가 `GetMessage`로 키를 꺼낸 뒤 `TranslateMessage`가 `WM_CHAR`를 만들어야 비로소 글자가 생기고 macOS와 리눅스도 포커스를 가진 곳 하나로 키를 보내는 점은 같습니다.

주소창에 들어간 글자는 키마다 자동완성을 처음부터 다시 돌리고 여러 provider가 낸 후보는 관련도 점수로 줄을 섭니다. 그래서 `g` 한 글자에 google.com이 뜨는 건 크롬이 google.com을 특별히 아는 게 아니라 **내가 그 주소를 많이 입력해 봤기 때문**입니다.

엔터를 누른 글자는 그대로 요청이 되지 않습니다. 브라우저는 먼저 주소인지 검색어인지 가르고 주소라면 스킴을 붙이고 URL 파서가 조각으로 나누며 정규화하고 호스트를 퓨니코드로 바꾸고 HSTS 목록을 확인한 뒤에야 `https://google.com/`이라는 요청할 주소를 얻습니다.

## 참고

- [alex/what-happens-when](https://github.com/alex/what-happens-when)
- [About Messages and Message Queues (Microsoft)](https://learn.microsoft.com/windows/win32/winmsg/about-messages-and-message-queues)
- [GetMessage function (Microsoft)](https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-getmessage)
- [WM_KEYDOWN message (Microsoft)](https://learn.microsoft.com/en-us/windows/win32/inputdev/wm-keydown)
- [Keyboard Input Overview (Microsoft)](https://learn.microsoft.com/windows/win32/inputdev/about-keyboard-input)
- [message_pump_win.cc (Chromium)](https://chromium.googlesource.com/chromium/src/+/main/base/message_loop/message_pump_win.cc)
- [The Life of an Input Event in Desktop Chrome UI](https://chromium.googlesource.com/chromium/src/+/main/docs/ui/input_event/index.md)
- [autocomplete_provider.h (Chromium)](https://chromium.googlesource.com/chromium/src/+/main/components/omnibox/browser/autocomplete_provider.h)
- [history_url_provider.h (Chromium)](https://chromium.googlesource.com/chromium/src/+/main/components/omnibox/browser/history_url_provider.h)
- [autocomplete_input.h (Chromium)](https://chromium.googlesource.com/chromium/src/+/main/components/omnibox/browser/autocomplete_input.h)
- [Omnibox History Provider (Chromium)](https://www.chromium.org/omnibox-history-provider)

- [autocomplete_input.cc (Chromium)](https://chromium.googlesource.com/chromium/src/+/lkgr/components/omnibox/browser/autocomplete_input.cc)
- [URL Standard (WHATWG)](https://url.spec.whatwg.org/)
- [RFC 3492 Punycode](https://www.rfc-editor.org/rfc/rfc3492)
- [Internationalized Domain Names in Google Chrome](https://chromium.googlesource.com/chromium/src/+/main/docs/idn.md)
- [A safer default for navigation: HTTPS (Chromium Blog)](https://blog.chromium.org/2021/03/)
- [Intent to Ship: HTTPS Upgrades](https://groups.google.com/a/chromium.org/g/blink-dev/c/cAS525en8XE)
- [RFC 6797 HTTP Strict Transport Security](https://www.rfc-editor.org/rfc/rfc6797)
- [transport_security_state_static.json (Chromium 55)](https://chromium.googlesource.com/chromium/src/+/55.0.2883.59/net/http/transport_security_state_static.json)
- [Bringing HSTS to www.google.com (Google Security Blog)](https://security.googleblog.com/2016/07/bringing-hsts-to-wwwgooglecom.html)
