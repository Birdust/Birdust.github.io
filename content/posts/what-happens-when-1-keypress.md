---
title: "google.com을 검색하면 생기는 일을 손끝에서부터 알아보기 (1) 키를 누르면 브라우저는 어떻게 알까?"
date: 2026-12-17T21:00:00+09:00
draft: false
categories: ["Dev"]
series: ["google.com을 검색하면 생기는 일을 손끝에서부터 알아보기"]
tags: ["키보드", "메시지 큐", "윈도우", "자동완성", "크롬"]
description: "g 키 하나가 윈도우 메시지 큐를 거쳐 주소창 글자가 되고 자동완성이 google.com을 맞히기까지"
cover: "/images/what-happens-when/06-providers.svg"   # 메인 카드 그림. 코드 조각(snippet)이 없을 때 보인다
---

> 면접 단골 질문인 주소창에 google.com을 입력하고 엔터를 누르면 무슨 일이 생기나를 [what-happens-when](https://github.com/alex/what-happens-when) 저장소를 따라 공부해 보는 시리즈입니다.
>
> 이 시리즈는 어찌 보면 간단한 주제를 바닥까지 파고듭니다. 읽다 보면 지나치게 깊이 들어가는 부분이 있을 수 있습니다.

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

### 운영체제에서 창으로

운영체제는 키 코드를 받으면 지금 입력을 받고 있는 창을 고르고 그 창에 키를 넘겨줍니다. 넘겨주는 모양은 운영체제마다 이름이 다른데 윈도우는 `WM_KEYDOWN`이라는 메시지를 보내고 macOS는 WindowServer가 `KeyDown` 이벤트(NSEvent)를 앱에 보내며 리눅스의 X 서버는 키 코드를 키보드 배열에 맞는 글자로 바꿔서 창에 전달합니다.

이름은 달라도 셋 다 결국 지금 입력을 받는 창인 크롬에 도착합니다.

## 2. 윈도우 메시지 큐

### 큐는 두 종류

윈도우는 시스템 전체에 하나 있는 **시스템 메시지 큐**와 화면을 다루는 스레드마다 하나씩 있는 **스레드 메시지 큐**를 씁니다. 운영체제가 키를 받아 만든 메시지는 먼저 시스템 메시지 큐에 들어가고 시스템이 하나씩 꺼내 어느 창으로 가야 하는지 본 다음 **그 창을 만든 스레드의 큐**로 옮깁니다.

![운영체제가 넣은 WM_KEYDOWN이 스레드 메시지 큐를 거쳐 메시지 루프에서 WM_CHAR를 만들고 WindowProc에 도착하는 길](/images/what-happens-when/01-message-queue.svg)

마이크로소프트 문서에 따르면 스레드는 처음에는 큐가 없이 만들어지고 창 관련 함수를 처음 부를 때 비로소 큐가 생깁니다. 화면과 상관없는 일만 하는 스레드까지 큐를 들고 있으면 낭비라서 필요한 스레드에만 만든다는 뜻입니다.

### 메시지 한 통에 든 것

큐에 들어가는 건 `MSG` 구조체이고 어느 창으로 가는지(`hwnd`)와 메시지 종류(`message`)와 값 두 개(`wParam` `lParam`)와 시각과 마우스 위치가 들어 있습니다. `g`를 누르면 `WM_KEYDOWN` 메시지가 오고 `wParam`에는 윈도우가 키마다 정해 둔 번호인 **가상 키 코드** `0x47`이 들어 있습니다.

`lParam`은 32비트 안에 여러 정보를 나눠 담습니다. 문서의 비트 표대로 `g`를 누를 때와 꾹 누르고 있을 때와 뗄 때를 나란히 놓으면 이렇습니다.

![g를 누를 때와 꾹 누를 때와 뗄 때 WM_KEYDOWN lParam의 비트를 칸별로 나란히 놓은 그림](/images/what-happens-when/03-lparam-bits.svg)

키를 꾹 누르고 있을 때 오는 반복 메시지는 30비트가 1이라서 처음 누른 것과 구분할 수 있습니다. 엔터의 스캔코드는 `0x1C`이고 `VK_RETURN`(`0x0D`)은 가상 키 코드인데 저장소는 이 부분에서 `VK_RETURN`을 스캔코드라고 적었습니다. **스캔코드는 키의 자리이고 가상 키 코드는 그 키가 무슨 키인지**라서 둘은 다른 값입니다.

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

큐에서 꺼내는 순서도 정해져 있습니다.

![GetMessage가 보낸 메시지와 넣은 메시지와 입력 메시지와 WM_PAINT와 WM_TIMER를 꺼내는 순서](/images/what-happens-when/04-getmessage-order.svg)

키 입력은 3번째인 입력 메시지에 해당합니다. 화면을 다시 그리라는 `WM_PAINT`와 타이머 `WM_TIMER`는 큐에 다른 메시지가 없을 때만 꺼내고 같은 창의 `WM_PAINT` 여러 개는 하나로 합쳐지는데 키 입력이 밀려 있는 동안 화면을 몇 번씩 다시 그리지 않으려는 장치입니다.

### 글자를 만드는 TranslateMessage

`WM_KEYDOWN`에는 가상 키 코드만 있고 **글자는 없습니다.** `TranslateMessage`가 지금 키보드 배열과 Shift 상태로 글자를 계산해 `WM_CHAR`를 큐에 하나 더 넣어 줘야 비로소 `g`라는 글자(`0x67`)가 생깁니다. Shift를 누른 채였다면 같은 `WM_KEYDOWN 0x47`에서 `WM_CHAR 0x47`인 `G`가 나옵니다.

![g를 한 번 누르고 뗄 때 WM_KEYDOWN과 WM_CHAR와 WM_KEYUP이 차례로 창 함수에 도착하는 순서](/images/what-happens-when/05-g-messages.svg)

그래서 `g` 한 번을 누르고 떼면 창 함수는 `WM_KEYDOWN`과 `WM_CHAR`와 `WM_KEYUP` 세 통을 받고 입력칸에 글자를 넣는 건 가운데 `WM_CHAR`입니다. 한글처럼 조합해서 입력할 때는 입력기가 키를 먼저 가져가서 `WM_KEYDOWN`의 가상 키 코드가 `VK_PROCESSKEY`로 바뀌고 조합 중인 글자는 `WM_IME_COMPOSITION` 같은 입력기 메시지로 따로 옵니다.

### 넣기와 보내기

저장소는 이 단계를 `SendMessage(hWnd, WM_KEYDOWN, VK_RETURN, lParam)`으로 설명하는데 문서를 보면 메시지를 전달하는 방법은 두 가지입니다.

| 방법 | 함수 | 동작 |
|---|---|---|
| 넣기(post) | `PostMessage` | 큐 끝에 넣고 바로 돌아옴 |
| 보내기(send) | `SendMessage` | 큐를 거치지 않고 창 함수를 바로 부르고 끝날 때까지 기다림 |

키보드 메시지는 **큐에 넣는 쪽**입니다. 그래서 키를 빠르게 여러 번 눌러도 순서가 섞이지 않고 앱이 잠깐 바빠도 키가 사라지지 않고 큐에 쌓여 있다가 처리됩니다.

`SendMessage`는 다른 스레드의 창에 보내면 그 스레드가 처리를 끝낼 때까지 보낸 쪽이 멈추기 때문에 서로 보내다가 둘 다 멈추는 교착 상태가 생길 수 있다고 문서에 따로 경고가 있습니다.

### 메시지 루프가 멈추면

메시지 루프가 무거운 일을 하느라 몇 초 동안 큐를 비우지 못하면 윈도우는 그 창을 **응답 없음**으로 봅니다. 이때 시스템은 원래 창을 숨기고 같은 자리에 같은 모양의 유령 창(ghost window)을 띄워서 사용자가 창을 옮기거나 닫을 수는 있게 해 줍니다. 창 제목에 응답 없음이 붙고 화면이 하얗게 흐려지는 게 이 유령 창입니다.

크롬도 같은 규칙을 사용합니다.

크롬의 화면 스레드는 `MessagePumpForUI`라는 자기 메시지 루프를 쓰는데 소스를 보면 안에서 `PeekMessage`로 꺼내고 `TranslateMessage`와 `DispatchMessage`를 부르는 게 같습니다.

다른 점은 크롬이 할 일(태스크)과 윈도우 메시지를 함께 기다리도록 `MsgWaitForMultipleObjectsEx`로 잠든다는 것이고 덕분에 메시지가 오거나 크롬 안에서 할 일이 생기면 어느 쪽이든 깨어납니다.

## 3. macOS와 리눅스

macOS에서는 **WindowServer** 프로세스가 키를 받아 지금 앞에 있는 앱으로 보내고 앱의 이벤트 루프가 `NSEvent`로 꺼내 **키 윈도우**의 **첫 응답자**(first responder)에게 `keyDown:`으로 넘깁니다. 첫 응답자는 지금 키 입력을 받을 화면 요소이고 여기서는 주소창입니다.

리눅스의 X11에서는 X 서버가 키를 **포커스를 가진 창의 프로그램**에 보내고 프로그램이 키맵으로 `g`를 찾습니다. 저장소는 X 서버가 창 관리자에게 보내고 창 관리자가 다시 창에 보낸다고 적었는데 창 관리자는 누구에게 포커스를 줄지 정하는 쪽이고 키 이벤트는 X 서버가 프로그램에 바로 보냅니다. Wayland에서는 컴포지터가 이 일을 담당합니다.

![윈도우는 입력 전담 스레드 / 스레드 메시지 큐 / GetMessage 반복문 / 포커스 가진 창 순서이고 macOS는 WindowServer / 앱 이벤트 큐 / NSApplication 이벤트 루프 / 키 윈도우의 첫 응답자 순서이며 리눅스 X11은 X 서버 / 프로그램 이벤트 큐 / XNextEvent 반복문 / 포커스 가진 창 순서로 셋 다 반복문으로 꺼내 한 곳으로만 보낸다](/images/what-happens-when/12-os-compare.svg)

운영체제마다 이름은 달라도 **키는 포커스를 가진 곳 하나로만 간다**는 점과 **앱이 반복문으로 이벤트를 꺼내 간다**는 점은 같습니다.

## 4. 크롬 주소창이 키를 받기까지

저장소는 포커스를 가진 창이 윈도우의 에디트 컨트롤이라고 적었는데 크롬 주소창은 윈도우 기본 입력칸이 아니라 크롬이 직접 그리는 뷰(`OmniboxViewViews`)입니다. 윈도우가 아는 건 크롬 창 하나뿐이고 그 창의 `WindowProc`이 메시지를 받으면 크롬이 알아서 안쪽의 주소창으로 나눠 줍니다.

크롬 문서의 키 이벤트 흐름을 정리하면 이렇습니다.

1. 운영체제 메시지를 플랫폼과 상관없는 `ui::KeyEvent`로 바꿉니다.
2. 한글처럼 조합해서 입력하는 경우를 위해 **입력기**(IME)에 먼저 보내고 입력기가 쓰면 여기서 끝납니다.
3. `Ctrl+T` 같은 단축키인지 `FocusManager`가 확인합니다.
4. 아니면 지금 포커스를 가진 뷰인 주소창이 받습니다.

주소창에 포커스가 있는 동안 키는 **웹 페이지에 전혀 가지 않습니다.** 웹 페이지를 그리는 렌더러 프로세스에 키가 가는 건 포커스가 페이지 안에 있을 때뿐이고 그때도 `Ctrl+T` 같은 브라우저 단축키는 페이지에 넘기지 않습니다.

## 5. g 한 글자로 google.com을 맞히는 법

### 키 하나마다 처음부터

주소창 글자가 바뀌면 크롬은 `AutocompleteController`에 지금 입력으로 후보를 다시 찾으라고 합니다. 이 컨트롤러가 자동완성의 중심이고 실제로 후보를 찾는 건 그 아래에 있는 여러 **provider**입니다. 컨트롤러는 입력을 provider 모두에게 나눠 주고 provider가 후보를 내놓으면 합쳐서 하나의 목록으로 만듭니다.

![AutocompleteController가 동기 provider와 비동기 provider에게 후보를 묻고 점수로 정렬해 드롭다운과 기본 후보를 만드는 흐름](/images/what-happens-when/06-providers.svg)

크롬 소스(`autocomplete_provider.h`)에 있는 provider 종류 중 자주 쓰이는 것만 보면 이렇습니다.

![크롬 자동완성 provider를 찾는 곳으로 묶으면 내 기록에서 찾는 HistoryQuick / HistoryURL / Bookmark / Shortcuts와 검색 엔진에 묻는 Search와 브라우저 안에서 찾는 Builtin / OpenTab / Calculator / Clipboard가 있다](/images/what-happens-when/13-provider-kinds.svg)

### 동기와 비동기

provider마다 응답하는 속도가 다릅니다. 메모리에서 찾는 provider는 바로 응답하고 검색어 추천처럼 서버에 물어야 하는 provider는 나중에 응답합니다. 그래서 컨트롤러는 **동기 단계**에서 바로 나온 결과로 목록을 먼저 그리고 늦게 온 결과가 도착할 때마다 목록을 고칩니다.

![g를 입력하면 HistoryQuick 메모리 색인 / HistoryURL 작은 기록 DB / Bookmark와 Shortcuts가 동기로 바로 응답해 목록을 먼저 그리고 기록 전용 스레드의 HistoryURL 전체 기록 DB와 Search 서버 검색어 추천이 비동기로 늦게 와서 그때마다 목록을 고친다](/images/what-happens-when/14-sync-async.svg)

방문 기록을 찾는 `HistoryURLProvider`는 이 두 단계를 다 씁니다. 처음에는 메모리에 올려 둔 작은 기록 DB에서 바로 찾고 그다음 전체 기록 DB는 기록 전용 스레드에서 따로 찾습니다.

소스 주석에 동기로 먼저 찾는 이유가 적혀 있는데 빠르게 입력하고 바로 엔터를 눌러도 **기록 DB가 얼마나 바쁜지와 상관없이 같은 결과**가 나오게 하려는 것입니다.

`HistoryQuickProvider`는 기록을 단어와 글자로 쪼개서 메모리에 색인을 만들어 두고 찾는데 목표가 **20ms 안에** 결과를 내는 것입니다. 모든 기록을 색인하지는 않고 직접 입력해 본 주소이거나 네 번 이상 방문했거나 72시간 안에 방문한 주소만 둡니다.

입력을 단어로 나눠 단어마다 찾은 결과의 교집합을 구하는데 후보가 500개를 넘으면 점수 계산을 포기하고 아무것도 내놓지 않는다고 합니다. `g`처럼 아주 짧은 입력이 여기에 걸리기 쉽고 이때 `g`로 시작하는 주소를 찾아 주는 건 `HistoryURLProvider`의 접두어 검색입니다.

![HistoryQuickProvider는 직접 입력해 본 주소 / 네 번 이상 방문 / 72시간 안에 방문한 기록만 메모리 색인에 넣고 단어마다 찾은 결과의 교집합을 내는데 후보가 500개를 넘으면 아무것도 내지 않아 g는 HistoryURL 접두어 검색이 맡는다](/images/what-happens-when/15-hqp-index.svg)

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

채운 부분이 선택된 상태라서 다음 글자가 선택된 첫 글자와 같으면 자연스럽게 이어 가고 다르면 선택 부분이 덮여서 사라집니다. 그래서 사용자는 자동완성을 무시하고 계속 쳐도 불편하지 않고 맞으면 엔터만 누르면 됩니다.

지울 때는 규칙이 하나 더 있습니다. `AutocompleteInput`의 `prevent_inline_autocomplete` 주석을 보면 사용자가 글자를 지운 직후에는 인라인 자동완성이 필요한 후보를 너무 높이 올리지 말라고 되어 있습니다.

지우자마자 다시 채워 버리면 사용자가 지운 걸 되돌리는 셈이라서 그렇습니다. 그래서 같은 `goo`인데 그냥 입력했을 때는 `gle.com`이 채워지고 `google.com`에서 지워서 `goo`가 됐을 때는 채워지지 않고 `goo` 검색이 기본 후보가 됩니다.

### 열 번 다시 돌기

키를 하나 입력할 때마다 컨트롤러는 이 과정을 처음부터 다시 합니다. google.com을 한 글자씩 입력하면 매번 후보를 새로 찾고 채우는 부분만 한 글자씩 줄어듭니다.

![google.com을 한 글자씩 입력할 때마다 내가 입력한 글자와 크롬이 인라인으로 채운 부분이 바뀌는 열 번의 모습](/images/what-happens-when/09-retype.svg)

google.com을 다 입력할 동안 자동완성은 열 번 돌아갑니다. 실제 크롬에서는 새 글자가 들어오면 아직 답이 안 온 앞의 비동기 요청을 취소하는데 `HistoryURLProvider` 주석에도 사용자가 빠르게 입력할 때 이 취소가 자주 일어난다고 적혀 있습니다. 서버 검색어 추천처럼 느린 답은 대부분 쓰이지도 못하고 버려진다는 뜻입니다.

## 6. 정리

키보드는 글자를 모르고 몇 번째 키인지만 알려 주며 글자는 운영체제의 키보드 배열이 정합니다. 윈도우에서는 키가 시스템 메시지 큐에서 포커스 창을 만든 스레드의 큐로 옮겨지고 앱의 메시지 루프가 `GetMessage`로 꺼낸 뒤 `TranslateMessage`가 `WM_CHAR`를 만들어야 비로소 글자가 생깁니다.

키 메시지는 `SendMessage`가 아니라 큐에 넣는 방식이라 순서가 지켜지고 루프가 몇 초 멈추면 창이 응답 없음이 됩니다.

주소창에 들어간 글자는 키마다 자동완성을 처음부터 다시 돌리고 여러 provider가 낸 후보는 관련도 점수로 줄을 섭니다. 직접 자주 입력한 주소는 입력 그대로 검색보다 점수가 높아서 기본 후보가 되고 그 주소가 지금 입력으로 시작하면 나머지가 선택된 채로 채워지는 게 인라인 자동완성입니다.

그래서 `g` 한 글자에 google.com이 뜨는 건 크롬이 google.com을 특별히 아는 게 아니라 **내가 그 주소를 많이 입력해 봤기 때문**입니다.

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
