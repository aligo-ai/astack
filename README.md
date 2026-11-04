# astack

Claude Code, Codex, T3 Code용 에이전트 스킬 모음입니다. `/astack:work`에 원하는 일을 말하면 작업에 필요한 만큼만 절차를 고릅니다. 바로 고칠 수 있는 일은 바로 고치고, 모호한 일은 정렬 인터뷰부터 진행하며, PR이 준비되면 멈춥니다.

## 설치

비공개 repo이므로 git 인증 정보에 접근 권한이 있어야 합니다. `gh auth login`과 `gh auth setup-git`을 한 번 실행하세요.

```sh
# Claude Code
claude plugin marketplace add aligo-ai/skills
claude plugin install astack@astack
claude plugin install astack-web@astack

# Codex
codex plugin marketplace add aligo-ai/skills
codex plugin add astack@astack
codex plugin add astack-web@astack
```

T3 Code는 provider에 활성화된 플러그인을 사용합니다.

설치 뒤 `/astack:setup`을 실행하면 역할별 모델 시트와 저장소 설정을 만들고, Codex용 리뷰 에이전트를 복사합니다. 실행하지 않아도 동작하며, 이때 모든 역할은 현재 모델로 실행됩니다.

## 스킬

직접 호출하는 스킬입니다.

| 스킬          | 용도                                                 |
| ------------- | ---------------------------------------------------- |
| `work`        | 기본 진입점. 목표를 받아 준비된 PR까지 진행          |
| `wayfinder`   | 크고 모호한 일을 지도와 티켓으로 나눔                |
| `arena`       | 여러 모델이 같은 문제를 풀고 서로 심사               |
| `interrogate` | 인증, 데이터, 돈, 동시성처럼 위험한 변경을 깊게 심문 |
| `how`         | 코드 동작과 현재 형태의 이유를 근거와 함께 설명      |
| `retro`       | 세션의 실수를 체크와 저장소 변경으로 전환            |
| `setup`       | 모델 시트, Codex 에이전트, 저장소 설정               |

상황에 맞으면 에이전트가 스스로 쓰는 스킬입니다. 직접 호출해도 됩니다.

| 스킬              | 용도                                                 |
| ----------------- | ---------------------------------------------------- |
| `grill`           | 정렬 인터뷰                                          |
| `prototype`       | 설계 질문에 답하는 일회용 프로토타입                 |
| `review`          | 병렬 리뷰어 4개와 발견 사항 검증                     |
| `council`         | 다른 모델의 독립 리뷰                                |
| `pr`              | PR 작성                                              |
| `babysit`         | CI와 리뷰를 지켜보며 대응                            |
| `full-send`       | "full send"라고 말했을 때만 머지까지 무인 진행       |
| `takeover`        | 다른 사람이나 에이전트의 PR 마무리, 오래된 PR 현대화 |
| `principles`      | 엔지니어링 원칙 색인                                 |
| `tdd`             | 테스트 우선 개발                                     |
| `domain-modeling` | `CONTEXT.md`, ADR, `docs/solutions` 관리             |
| `writing`         | AI 티 없는 글쓰기와 GitHub 댓글 형식                 |

`astack-web` 플러그인에는 `web-ui`, `web-review`, `effect-backend`가 있습니다.

## 저장소에 생기는 파일

스캐폴딩은 없습니다. 내용이 생길 때 만듭니다.

| 파일                                       | 내용                        |
| ------------------------------------------ | --------------------------- |
| `specs/changes/YYYY-MM-DD-<slug>.md`       | 정렬 결과. gitignore 대상   |
| `CONTEXT.md`, `docs/contexts/*/CONTEXT.md` | 용어와 영역별 불변 조건     |
| `docs/adr/NNNN-slug.md`                    | 되돌리기 어렵고 놀라운 결정 |
| `docs/solutions/<topic>.md`                | 작업하며 얻은 지식          |

## 개발

```sh
node scripts/check.mjs                 # 마켓플레이스 검증
node scripts/check.mjs --write-agents  # agents/*.md에서 agents/*.toml 재생성
claude --plugin-dir plugins/astack
```

아이디어 출처는 [PROVENANCE.md](PROVENANCE.md)에 있습니다.
