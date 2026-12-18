---
title: "동시성 바닥까지 긁어먹기 (2) 락을 걸었는데도 번호가 겹쳤다 — 격리 수준이 락을 이긴다"
date: 2026-12-17T17:05:00+09:00
draft: true
categories: ["Troubleshooting"]
series: ["동시성 바닥까지 긁어먹기"]
tags: ["백엔드", "PostgreSQL", "트랜잭션", "격리수준", "MVCC"]
description: "락을 걸었는데 같은 번호가 나온 이유를 두 세션으로 재현하고 격리 수준과 스냅샷을 파고든 기록"
cover: "/images/concurrency-series/05-snapshot-before-lock.svg"
---

> 1편에서 advisory lock으로 채번을 묶었는데 시험에서 같은 번호가 다시 나온 이유를 트랜잭션과 스냅샷과 격리 수준부터 짚어 본 동시성 시리즈 2편입니다.
> 실험은 제 컴퓨터의 PostgreSQL 15 컨테이너와 Spring Boot 3.5로 다시 재 봤습니다.

## 1. 트랜잭션은 무엇일까?

**트랜잭션**은 여러 쿼리를 하나의 일로 묶는 단위입니다. 1편의 채번에서는 락을 잡고 MAX를 읽고 저장하는 세 단계가 한 트랜잭션이었고 이 묶음이 지켜 주는 성질을 머리글자로 ACID라고 합니다.

| 성질 | 뜻 | PostgreSQL이 지키는 방법 |
|---|---|---|
| 원자성 (Atomicity) | 전부 되거나 전부 안 됨 | 실패하면 롤백 |
| 일관성 (Consistency) | 전후에 제약이 지켜짐 | 기본키와 UNIQUE와 외래키 |
| 격리성 (Isolation) | 동시에 도는 트랜잭션이 서로의 중간 상태를 못 봄 | 스냅샷과 락 |
| 지속성 (Durability) | 커밋한 것은 장애가 나도 남음 | WAL을 디스크에 쓰고 커밋 |

이 글에서 문제가 된 것은 **격리성**입니다. 격리성은 켜고 끄는 성질이 아니라 얼마나 떼어 놓을지 고르는 단계가 있고 단계마다 보이는 것이 다릅니다.

## 2. 스냅샷: 트랜잭션이 보는 세상

PostgreSQL은 행을 고칠 때 원래 행을 덮어쓰지 않고 **새 버전을 하나 더 만들어** 두는데 이걸 **MVCC**(다중 버전 동시성 제어)라고 합니다. 그래서 누가 고치는 중이어도 읽는 쪽은 기다리지 않고 예전 버전을 읽을 수 있습니다.

어떤 버전을 읽을지는 **스냅샷**이 정합니다. 스냅샷은 이 시점까지 커밋된 것만 보인다는 기준선이고 격리 수준은 결국 **스냅샷을 언제 잡느냐**의 차이입니다.

| 격리 수준 | 스냅샷을 잡는 때 |
|---|---|
| READ COMMITTED (PostgreSQL 기본) | 문장마다 새로 |
| REPEATABLE READ | 트랜잭션의 첫 문장에서 한 번 |
| SERIALIZABLE | REPEATABLE READ와 같고 위험한 조합을 찾아 한쪽을 실패시킴 |

## 3. 격리 수준과 이상 현상

스냅샷을 언제 잡느냐에 따라 생기는 이상한 현상들을 하나씩 재 봤습니다. 두 세션을 0.2초 차이로 띄우고 각자 커밋 전에 1초씩 기다리게 했습니다.

### 반복 불가능 읽기

한 트랜잭션에서 같은 행을 두 번 읽는 사이에 다른 세션이 100을 50으로 바꾸고 커밋했습니다.

| 격리 수준 | 첫 번째 읽기 | 두 번째 읽기 |
|---|---|---|
| READ COMMITTED | 100 | **50** |
| REPEATABLE READ | 100 | 100 |

READ COMMITTED는 문장마다 스냅샷을 새로 잡아서 같은 트랜잭션 안에서도 값이 바뀌어 보이고 이걸 **반복 불가능 읽기**(non-repeatable read)라고 합니다.

### 갱신 유실

잔액 100을 두 세션이 각각 읽고 10을 더해 썼습니다. 둘 다 반영되면 120이어야 합니다.

| 격리 수준 | 최종 값 | 나중 세션 |
|---|---|---|
| READ COMMITTED | **110** | 오류 없이 성공 |
| REPEATABLE READ | 110 | `could not serialize access due to concurrent update` |

READ COMMITTED에서는 한쪽의 +10이 **오류 없이 사라졌는데** 이게 **갱신 유실**(lost update)이고 1편의 조용한 덮어쓰기와 같은 모양입니다. REPEATABLE READ는 내가 읽은 뒤에 남이 고친 행을 고치려 하면 실패시켜서 유실 대신 오류를 냅니다.

### 쓰기 치우침

당직 의사 두 명이 각자 다른 사람이 당직이면 나는 빠져도 된다고 확인하고 자기 행만 고쳤습니다. 둘 중 한 명은 남아야 합니다.

| 격리 수준 | 남은 당직 | 나중 세션 |
|---|---|---|
| REPEATABLE READ | **0** | 오류 없이 성공 |
| SERIALIZABLE | 1 | `could not serialize access due to read/write dependencies among transactions` |

두 세션이 **서로 다른 행**을 고쳐서 행 락끼리 부딪히지 않고 REPEATABLE READ도 막지 못하는데 이걸 **쓰기 치우침**(write skew)이라고 합니다. SERIALIZABLE은 누가 무엇을 읽고 썼는지 따라가다가 순서대로 실행했다면 나올 수 없는 결과면 한쪽을 실패시킵니다.

### 한눈에 비교

| | 반복 불가능 읽기 | 갱신 유실 | 쓰기 치우침 |
|---|---|---|---|
| READ COMMITTED | 생김 | 생김 | 생김 |
| REPEATABLE READ | 막음 | 오류로 막음 | 생김 |
| SERIALIZABLE | 막음 | 오류로 막음 | 오류로 막음 |

강한 격리 수준은 이상 현상을 **기다리게 해서가 아니라 실패시켜서** 막기 때문에 올리는 순간 실패를 받아 다시 하는 코드가 같이 필요합니다.

## 4. 문제 상황: 락을 걸었는데도 같은 번호

1편에서 채번을 advisory lock으로 묶은 뒤 시험하는 중에 같은 번호가 다시 나왔습니다. 처음 코드는 락과 MAX 읽기를 **한 문장**에 넣어 두었습니다.

```sql
INSERT INTO control_log
SELECT coalesce(max(log_no), 0) + 1, ...
FROM control_log, (SELECT pg_advisory_xact_lock(1)) l;
```

락을 잡아야 MAX를 읽을 수 있으니 줄을 설 거라고 생각했는데 두 세션으로 재현하니 **A=1 B=1**이 나왔습니다.

![B는 문장을 시작할 때 스냅샷을 먼저 잡고 락을 기다려서 A가 커밋한 1을 보지 못한다](/images/concurrency-series/05-snapshot-before-lock.svg)

2절에서 본 대로 READ COMMITTED는 **문장이 시작될 때** 스냅샷을 잡습니다. B의 문장은 시작하자마자 스냅샷을 잡고 그다음에 락을 기다리기 때문에 A가 커밋하고 락을 풀어 준 뒤에도 B는 A가 커밋하기 전 스냅샷으로 MAX를 읽어 0을 보게 됩니다. **락은 줄을 세웠지만 B가 보는 세상은 줄을 서기 전에 이미 정해져 있었던 것**입니다.

## 5. 대안: 락 뒤에 최신 값을 보는 방법

결국 락을 잡은 **뒤에** 잡힌 스냅샷으로 읽어야 합니다. 같은 두 세션 실험으로 방법마다 재 봤습니다.

### 락과 읽기를 다른 문장으로

```sql
BEGIN;
SELECT pg_advisory_xact_lock(1);                                   -- 문장 1
INSERT INTO control_log SELECT coalesce(max(log_no), 0) + 1, ...;  -- 문장 2
COMMIT;
```

READ COMMITTED에서는 문장 2가 락을 잡은 뒤에 새 스냅샷을 잡으니 **A=1 B=2**로 정상이었습니다. 코드도 거의 그대로입니다.

대신 이 방법은 **READ COMMITTED에서만** 맞습니다. 같은 코드를 REPEATABLE READ로 돌리니 **A=1 B=1**로 다시 겹쳤습니다. REPEATABLE READ는 트랜잭션의 첫 문장인 락 문장에서 스냅샷을 고정해 버리기 때문입니다. 누군가 정합성을 높이려고 격리 수준을 올리는 순간 **락이 조용히 쓸모없어집니다**.

### 행 락으로 읽기: SELECT FOR UPDATE

1편의 번호표 테이블처럼 잠글 행이 있으면 `SELECT ... FOR UPDATE`나 `UPDATE ... RETURNING`이 락을 기다린 뒤 그 행의 **최신 커밋 버전**을 다시 읽습니다. 격리 수준과 상관없이 최신 값을 보지만 REPEATABLE READ에서는 기다린 행이 바뀌어 있으면 3절처럼 오류가 나고 무엇보다 잠글 행이 있어야 합니다.

### SERIALIZABLE과 재시도

SERIALIZABLE로 올리면 겹친 쪽이 오류로 실패하니 받아서 다시 하면 됩니다. 하지만 1편에서 쟀듯이 몰리는 상황에서는 재시도 없이 1000번 중 911번이 실패해서 재시도가 대부분이 됩니다.

### 시퀀스

시퀀스의 `nextval()`은 스냅샷과 상관없이 다음 번호를 바로 나눠 줘서 이 문제가 아예 없습니다. 1편과 같은 이유로 바로 바꾸지 못했습니다.

### 고른 것

| 방법 | 결과 | 장점 | 단점 |
|---|---|---|---|
| 락과 MAX를 한 문장에 | A=1 B=1 | 코드가 짧음 | 막지 못함 |
| 문장 분리 (READ COMMITTED) | A=1 B=2 | 코드가 거의 그대로 | 격리 수준에 묶임 |
| 문장 분리 (REPEATABLE READ) | A=1 B=1 | | 막지 못함 |
| SELECT FOR UPDATE | 최신 값 | 격리 수준에 덜 묶임 | 잠글 행이 필요 |
| SERIALIZABLE과 재시도 | 오류 뒤 재시도 | DB가 찾아 줌 | 몰리면 재시도 폭증 |
| 시퀀스 | 충돌 없음 | 정석 | 스키마 변경 |

**문장을 나누는 방법**을 골랐는데 스키마를 바꾸지 않고 코드 변화가 가장 작기 때문입니다. 대신 격리 수준에 묶인다는 약점이 있어서 이 방식은 READ COMMITTED가 전제라는 것을 락 범위와 함께 문서로 남겼습니다.

## 6. 또 하나의 함정: 트랜잭션이 열리지 않았다

같은 채번을 Spring Boot로 옮기면서 공통 부품에 스레드 40개 동시 시험을 돌렸는데 처음 구현은 **40건 중 29건만 성공**했습니다. 락과 문장 분리는 그대로였는데 이번에는 트랜잭션 자체가 열리지 않았습니다.

![컨트롤러가 부르면 프록시가 트랜잭션을 열지만 같은 객체 안에서 this로 부르면 프록시를 거치지 않는다](/images/concurrency-series/06-proxy-self-call.svg)

Spring의 `@Transactional`은 메서드 안에 트랜잭션 코드를 넣는 게 아니라 객체 앞에 **프록시**를 세워 두고 바깥에서 들어오는 호출을 프록시가 받아 트랜잭션을 엽니다. 그런데 같은 객체 안에서 `this.insert()`로 부르면 프록시를 거치지 않아 `@Transactional`이 아무 일도 하지 않습니다. 트랜잭션이 없으니 문장마다 바로 커밋되고 `pg_advisory_xact_lock`은 **락 문장이 끝나자마자 풀려서** 락이 없는 것과 같아집니다.

제 컴퓨터에서 같은 구조를 만들어 스레드 40개로 세 번 돌렸습니다.

| 부르는 방법 | 1회 | 2회 | 3회 |
|---|---|---|---|
| 같은 클래스 안에서 `@Transactional` 메서드 호출 | 15 / 40 | 9 / 40 | 7 / 40 |
| `TransactionTemplate`으로 직접 열기 | 40 / 40 | 40 / 40 | 40 / 40 |

고치는 방법은 세 가지가 있었습니다.

| 방법 | 장점 | 단점 |
|---|---|---|
| `@Transactional` 메서드를 다른 빈으로 분리 | 어노테이션을 그대로 씀 | 클래스가 늘고 같은 실수를 또 하기 쉬움 |
| 자기 자신의 프록시를 주입받아 호출 | 클래스 그대로 | 코드만 봐서는 이유를 알기 어려움 |
| `TransactionTemplate`으로 직접 열기 | 트랜잭션 경계가 코드에 그대로 보임 | 어노테이션보다 길어짐 |

채번은 **락과 트랜잭션 경계가 정확히 맞아야** 의미가 있는 코드라서 경계가 눈에 보이는 `TransactionTemplate`을 골랐고 고친 뒤에는 40건 모두 서로 다른 번호로 저장됐습니다.

## 7. 실패한 트랜잭션 안에서는 다시 읽을 수 없다

트랜잭션 경계는 반대 방향으로도 문제를 만듭니다. 긴급차 출동 이력은 출동 하나에 한 줄만 남아야 해서 같은 출동이 다시 오면 기존 이력을 돌려줘야 했습니다. 처음에는 조회해서 없으면 저장하고 UNIQUE 충돌이 나면 다시 조회하는 흐름을 한 트랜잭션에 넣었는데 동시에 다시 보내면 실패했습니다.

PostgreSQL에서 직접 해 보면 이유가 보입니다.

```text
BEGIN;
INSERT ... (이미 있는 출동 번호)
ERROR:  duplicate key value violates unique constraint ...
SELECT ... (기존 이력 다시 읽기)
ERROR:  current transaction is aborted, commands ignored until end of transaction block
```

PostgreSQL은 트랜잭션 안에서 오류가 한 번 나면 **그 트랜잭션의 나머지 문장을 모두 거부**하고 Spring도 이 트랜잭션을 롤백만 가능한 상태(rollback-only)로 표시합니다.

| 방법 | 확인한 것 | 장점 | 단점 |
|---|---|---|---|
| 세이브포인트로 되돌린 뒤 읽기 | 기존 행이 읽힘 | 한 트랜잭션 유지 | 코드와 ORM 설정이 복잡해짐 |
| `INSERT ... ON CONFLICT DO NOTHING` 뒤 읽기 | 0행 삽입 뒤 기존 행이 읽힘 | 오류 자체가 안 남 | ORM 저장 대신 직접 쿼리 |
| 저장을 별도 트랜잭션으로 분리 | | 기존 JPA 저장을 그대로 씀 / 저장이 실패해도 바깥은 멀쩡함 | 6절처럼 빈 분리가 필요 |

저는 **저장을 별도 빈의 트랜잭션으로 분리**하고 바깥 메서드에는 트랜잭션을 두지 않았습니다. 충돌로 저장 트랜잭션이 롤백되면 바깥에서 새 트랜잭션으로 상대가 커밋한 행을 읽습니다. 같은 출동을 10건씩 동시에 세 번 다시 보냈을 때 매번 이력은 한 줄이었고 그 사이 충돌 27번이 모두 기존 이력 반환으로 끝났습니다.

## 8. 배운 것

락을 걸었다는 사실보다 **스냅샷이 언제 잡히는지**가 결과를 정했고 격리 수준을 올리는 것도 안전해지는 쪽으로만 움직이지 않았습니다. 그래서 동시성 코드에는 어떤 격리 수준을 전제로 하는지 적어 두고 두 세션 재현처럼 순서를 강제한 실험으로 확인해야 했습니다. 그리고 트랜잭션은 어노테이션을 붙였다고 열리는 게 아니라 **실제로 어디서 열리고 닫히는지**를 확인해야 했습니다.

## 참고

- [PostgreSQL 15 Transaction Isolation](https://www.postgresql.org/docs/15/transaction-iso.html)
- [PostgreSQL 15 Concurrency Control: Introduction (MVCC)](https://www.postgresql.org/docs/15/mvcc-intro.html)
- [Spring Framework: Using @Transactional (proxy mode)](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)
