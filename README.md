# astack

AligoAI의 공용 에이전트 스킬 모음

## 설치 방법

git 인증 정보에 접근을 하기 위해 [github cli](https://cli.github.com/)를 설치 후 로그인을 하고 난 후 다음 명령어를 쳐주세요.

```sh
gh auth setup-git
```

그 후 `Claude Code`, `Codex`, `Antigravity` 중 사용하는 도구에 플러그인을 설치합니다.

### Claude Code

```sh
claude plugin marketplace add aligo-ai/astack
claude plugin install astack@astack
claude plugin install astack-web@astack
```

### Codex

```sh
codex plugin marketplace add aligo-ai/astack
codex plugin add astack@astack
codex plugin add astack-web@astack
```

### Antigravity

`agy`는 이 저장소의 마켓플레이스 파일을 읽지 못하므로, 저장소를 클론한 뒤 플러그인 폴더를 지정해 설치합니다. `agy`가 Claude Code 플러그인을 Antigravity 형식으로 변환해 설치합니다.

```sh
git clone https://github.com/aligo-ai/astack.git ~/.local/share/astack-src
agy plugin install ~/.local/share/astack-src/plugins/astack
agy plugin install ~/.local/share/astack-src/plugins/astack-web
```

## 업데이트 방법

Claude Code와 Codex는 마켓플레이스를 먼저 최신 상태로 갱신한 다음 플러그인을 업데이트합니다.

### Claude Code

```sh
claude plugin marketplace update astack
claude plugin update astack@astack
claude plugin update astack-web@astack
```

업데이트한 내용은 Claude Code를 다시 시작해야 적용됩니다.

### Codex

```sh
codex plugin marketplace upgrade astack
codex plugin add astack@astack
codex plugin add astack-web@astack
```

`codex plugin marketplace upgrade`는 마켓플레이스 사본만 갱신하므로, `codex plugin add`를 다시 실행해 갱신된 사본으로 플러그인을 재설치합니다.

### Antigravity

클론을 최신으로 받은 다음 다시 설치하면 기존 설치를 교체합니다.

```sh
git -C ~/.local/share/astack-src pull
agy plugin install ~/.local/share/astack-src/plugins/astack
agy plugin install ~/.local/share/astack-src/plugins/astack-web
```

## 사용법

### 최초 세팅

`astack`은 처음 사용을 할 때, 어떤 모델을 어떤 Effort 레벨에서 실행을 할 지 정해줘야합니다. `Claude Code`, `Codex`, `Antigravity` 중 하나를 실행하고 다음 스킬을 실행시키면 작업별 모델을 설정할 수 있습니다.

- Claude Code

```
/astack:setup
```

- Codex

```
$astack:setup
```

- Antigravity

```
/astack:setup
```

`astack:setup`을 실행하고 나면 `~/.config/astack/models.claude.md`(Claude Code), `~/.config/astack/models.codex.md`(Codex), `~/.config/astack/models.agy.md`(Antigravity) 중 하나에 작업별로 어떤 모델들을 사용할지 정의하는 문서가 생성됩니다.
해당 문서에서 적절히 모델과 Effort 레벨을 설정을 해 최적의 설정을 맞춰나가면 됩니다.

Antigravity의 서브에이전트는 Gemini 등급 `pro`, `flash`, `flash_lite` 중에서만 고를 수 있고 Effort 레벨은 따로 지정할 수 없습니다. 그래서 `models.agy.md`에는 역할마다 등급만 적습니다.

### 작업하기 `astack:work`

`astack`은 기본적으로 `astack:work`라고 하는 엔트리포인트 스킬을 통해 작업을 하게 됩니다. `astack:work` 스킬과 하고자 하는 작업을 그 뒤에 작성한 후 실행합니다.

```
/astack:work 작업내용...
```

`astack:work`를 하면 머지 가능한 pr까지 작업을 하게 됩니다.

### 방해받지 않고 머지까지 작업하기 `astack:full-send`

`astack:full-send`는 `astack:work`가 하는 작업을 하는데, 작업을 멈추지 않고 알아서 pr을 머지할 때 까지 자동으로 작업을 하게 됩니다.

```
/astack:full-send 작업내용...
```

## 스킬 설명

### `astack:work`

`astack:work`는 `astack`의 핵심 스킬로, 자동화된 워크플로우 스킬입니다.

`astack:work`는 작업 내용에 따라 여러 `모드`를 이용해 작업을 하게 됩니다.

1. 작업이 명확한 경우 별도의 작업 없이 pr까지 작업
2. 작업이 모호하거나, 여러 방향성을 가질 수 있는 경우 `grill` 세션을 가지고, 그 후 pr까지 작업
3. 작업이 방대해 하나의 세션 안에서 모든 작업을 끝마칠 수 없는 경우 `wayfinder`를 이용해 작업을 분할
4. UI나 동작을 직접 확인을 한 후 결정해야 하는 경우 `prototype`을 이용해 프로토타입 생성 후 결과물을 바탕으로 작업

`grill`과 `wayfinder` 세션을 가지면 스펙 파일이 생성되며, 위치는 `<project_root>/specs/changes/YYYY-MM-DD-<spec>.md` 파일입니다. 스펙 파일은 사용자의 결정사항 등을 작성하는 파일이며, 별도의 지시사항이나 작업할 태스크 등을 정의하지는 않습니다.

예시:

```
/astack:work `http://localhost:3000/ko/page`의 레이아웃을 flex에서 grid로 변경하고, 윈도우 너비에 따라 반응해 column 수가 적절히 바뀌도록 만들어줘
```

### `astack:full-send`

`astack:full-send`는 `astack:work`와 같은 작업을 하지만 중간에 멈춰서 사용자에게 질문을 날리지 않고 pr을 머지할 때 까지 자동으로 작업을 하는 스킬입니다. 그래서 `astack:work`의 `grill`이나 `wayfinder` 작업을 수행하지 않습니다. 사용자에게 질문을 할 때도 작업이 중간에 중단되지 않도록 만들어졌습니다.

예시:

```
/astack:full-send `./apps/frontend`에 있는 버튼 스타일을 최신 버전의 shadcn/ui에 맞춰서 변경해줘
```

### `astack:how`

`astack:how`는 무엇이 어떻게 동작하는지를 설명을 할 때 사용하는 스킬입니다.

예시:

```
/astack:how `./apps/backend`의 인증 권한 시스템이 어떻게 동작해?
```

### `astack:why`

`asyack:why`는 무엇이 왜 그런 형태가 된 건지 이유를 설명하는 스킬입니다.

예시:

```
/astack:why `./apps/backend`의 인증 권한 시스템은 왜 그렇게 구현된거야?
```

### `astack:retro`

`astack:retro`는 현재 세션에서 AI가 했던 실수를 종합해 개선을 하는 self improvement 스킬입니다.

예시:

```
/astack:retro
```

### `astack:rephrase-last-message`

`astack:rephrase-last-message`는 AI가 이전에 했던 답변을 사용자가 이해하기 쉬운 언어로 다시 설명을 하도록 만들어주는 스킬입니다.

예시:

```
/astack:rephrase-last-message 작업한 태스크 목록을 보기 쉽게 정렬해줘
```

### `astack:handoff`

`astack:handoff`는 지금 세션의 작업을 새 세션이 이어받을 수 있도록 핸드오프 파일로 정리하는 스킬입니다. 컨텍스트를 비우기 전이나 작업을 다른 세션, 모델, 사람에게 넘길 때 사용합니다. 파일은 저장소가 아닌 임시 디렉터리(`$TMPDIR` 또는 `/tmp`)에 저장하고, 새 세션에 붙여 넣을 프롬프트를 함께 알려줍니다. 인자로 다음 세션에서 할 일을 적으면 그 일에 맞춰 내용을 추립니다.

예시:

```
/astack:handoff 남은 리뷰 지적 사항 반영하고 PR 머지까지
```

### `astack:ask`

`astack:ask`는 지금 대화의 맥락을 읽고 다음에 실행할 astack 스킬이나 흐름을 추천하는 스킬입니다. 추천만 하고 스킬을 직접 실행하지는 않습니다. 실행할 명령어를 목표까지 채워서 알려주고, 비슷한 스킬이 둘 있으면 어느 쪽이 맞는지 이유와 함께 말합니다. 긴 세션을 이어갈지, 비울지, `handoff`로 넘길지도 물어볼 수 있습니다.

예시:

```
/astack:ask 이 기능을 바로 만들어도 될지, grill부터 해야 할지 모르겠어
```

```
/astack:ask pr까지 작성을 했는데, 이 다음은 뭘 해야해?
```

### `astack:reframe`

`astack:reframe`은 만들려는 것을 뭐라고 불러야 할지 몰라서 에이전트에게 정확히 요청하기 어려울 때 쓰는 스킬입니다. 사용자의 파일과 사용자가 직접 쓴 설명에서 출발합니다. 설명이 여러 문제로 읽히면 후보가 될 문제 두세 개를 들고, 각각을 가르는 단서를 붙인 뒤 가장 가능성이 높은 쪽을 고릅니다. 그다음 전문 용어 8~12개를 만들 결과물을 크게 바꾸는 순서로 알려 줍니다. 용어마다 설명의 어느 부분에 해당하는지 밝히고, 링크를 직접 열어 확인한 실제 프로젝트를 붙입니다. 같은 문제를 다른 이름으로 풀어 온 이웃 분야 두세 곳에서도 용어를 빌려 오고, 그 비유가 어디서 맞지 않는지 말합니다. 마지막으로 새 용어로 사용자의 설명을 다시 씁니다. 다시 쓴 설명은 `grill`이나 `work`에 넘겨 바로 만들 수 있고, `sharpen`으로 한 번 더 다듬을 수도 있습니다. 사용자가 `/astack:reframe`을 입력할 때만 실행됩니다.

예시:

```
/astack:reframe 설정 페이지에서 어떤 필드는 바로 저장되고 어떤 필드는 제출해야 저장돼서 사람들이 수정한 내용을 잃어버려
```

### `astack:sharpen`

`astack:sharpen`은 에이전트에게 보낼 프롬프트를 보내기 전에 더 깊게 다듬고 싶을 때 쓰는 스킬입니다. 범위를 넓히지 않고 깊이를 더합니다. 먼저 네 가지에 답합니다. 이 분야 최고 전문가라면 요청받지 않아도 할 일, 이미 가공된 자료 대신 출발점으로 삼을 원자료, 쓸 방법과 도구, 그리고 에이전트나 사용자가 아닌 무언가로 결과가 맞는지 확인할 방법입니다. 그다음 그 내용을 요구하도록 프롬프트를 다시 씁니다. 다시 쓴 프롬프트는 실험으로 가릴 수 있는 선택은 프로토타입을 만들어 본 결과로 추천하라고 에이전트에게 요구합니다. 실험으로 정할 수 없는 제품 판단과 취향 판단은 사용자에게 묻는 질문으로 남깁니다. 작업 자체는 하지 않고 다시 쓴 프롬프트만 돌려줍니다. 인자 없이 실행하면 직전 메시지를 다듬습니다. 사용자가 `/astack:sharpen`을 입력할 때만 실행됩니다.

예시:

```
/astack:sharpen 결제 페이지 로딩이 느린데 빠르게 해줘
```

### `astack:visualize`

`astack:visualize`는 구조, 흐름, 비교를 그림으로 보여 주는 스킬입니다. 결과물을 읽을 곳에 맞춰 형식을 고릅니다. PR 본문과 이슈, GitHub 댓글, 저장소의 Markdown 문서에는 Mermaid 다이어그램이나 표를 넣습니다. 대화에서는 HTML 페이지 하나로 보여 줍니다.

다이어그램 제작에는 `cathrynlavery/diagram-design` 스킬 전체([가이드](plugins/astack/skills/visualize/references/diagram-design.md), 시맨틱 패턴 10종, 시각 유형 54종 문서, 스타일 가이드와 프리셋, HTML 템플릿 6종과 예제 246종, 검증·추출·내보내기 스크립트 12종)를 내장해 사용합니다. `.drawio`, Mermaid, `.excalidraw`, PlantUML 파일을 다시 그리거나 PNG, SVG, PDF로 내보내는 작업도 지원합니다. 다이어그램을 만든 뒤에는 `self_check.py`와 `verify_geometry.py`로 접근성, 연결선 규칙, 요소 겹침을 검증합니다.

HTML 페이지는 T3 Code에서는 미리보기로, Artifact 도구가 있는 Claude Code에서는 비공개 Artifact 링크로 열리고, 그 밖의 환경에서는 브라우저로 열 파일 경로를 알려 줍니다. `astack-web`이 설치되어 있으면 HTML 다이어그램에는 `diagram-design`의 디자인 시스템을 우선 적용하고 표 등 나머지 화면은 `web-ui`의 기준을 따릅니다. 제목, 라벨, 표, 설명 같은 그림 속 글은 `writing` 기준에 맞춰 다듬습니다.

단독으로 실행해도 되고, 다른 스킬 뒤에 붙여도 됩니다. 붙이면 앞의 스킬이 내용을 정하고 `visualize`는 보여 주는 방식만 바꿉니다. `how`, `prototype`도 그림이 글보다 나을 때 이 스킬을 따릅니다.

예시:

```
/astack:pr /astack:visualize
```

```
/astack:how /astack:visualize `./apps/backend`의 인증 요청이 어떤 순서로 처리돼?
```

### `astack:setup`

`astack:setup`은 astack을 처음 설치했을 때 어떤 모델이 어떤 작업을 맡을 지 결정하는 모델 시트를 생성하기 위한 스킬입니다. `astack:setup`을 실행하면 어떤 effort 레벨에서 어떤 모델을 어떤 작업에 사용할 지 사용자에게 물어보고, 답변을 정리해 `~/.config/astack/models.claude.md` 혹은 `~/.config/astack/models.gpt.md`에 저장합니다.

예시:

```
/astack:setup
```

## 스킬 구조

사용자가 호출하는 스킬에서 다른 스킬로 이어지는 흐름입니다. `full-send`는 `work`를 무인 모드로 실행하며, 이때 `council`, `babysit`, 머지까지 진행합니다.

```mermaid
graph TD
  U((user)) --> work & fullsend[full-send] & how & why & retro & setup & handoff & ask & rephrase[rephrase-last-message]
  fullsend -->|unattended| work
  work --> grill & wayfinder & prototype
  wayfinder --> grill & prototype & research
  grill --> research
  work --> PB[playbooks] --> tdd & domain-modeling & principles & web-ui & effect-backend
  PB --> arena & interrogate
  work --> review --> AG[reviewer agents]
  review -->|Routing| interrogate & web-review & effect-backend
  work -->|unattended| council & babysit
  work --> pr --> writing
  how & prototype --> visualize
  visualize --> writing
  why & research --> researcher[researcher agent]
```

## 스킬 리스트

### 사용자가 호출하는 스킬

| 스킬                    | 용도                                                   |
| ----------------------- | ------------------------------------------------------ |
| `work`                  | 기본 진입점. 목표를 받아 준비된 PR까지 진행            |
| `full-send`             | pr 머지까지 자동으로 무인 진행                         |
| `how`                   | 코드가 동작하는 방식과 코드를 둘 위치를 설명           |
| `why`                   | 코드가 지금 형태가 된 이유를 변경 이력에서 찾아 설명   |
| `retro`                 | 세션의 실수를 체크와 저장소 변경으로 전환              |
| `rephrase-last-message` | 직전 답변을 전문 용어 없이, 빠진 맥락을 채워 다시 설명 |
| `handoff`               | 새 세션이 이어받을 수 있게 지금 작업을 파일로 정리     |
| `ask`                   | 대화 맥락에 맞는 다음 스킬이나 흐름을 추천             |
| `reframe`               | 만들려는 것의 전문 용어를 알려 주고 설명을 다시 씀     |
| `sharpen`               | 보내기 전에 프롬프트를 더 깊게 다시 씀                 |
| `setup`                 | 모델 시트, Codex 에이전트, 저장소 설정                 |

### 에이전트가 스스로 실행하는 스킬

`work`와 `full-send`가 필요할 때 호출합니다. 직접 슬래시로 실행하거나 "grill 해줘", "리뷰해줘"처럼 말로 요청해도 됩니다.

| 스킬              | 용도                                                 |
| ----------------- | ---------------------------------------------------- |
| `grill`           | 정렬 인터뷰                                          |
| `wayfinder`       | 크고 모호한 일을 지도와 티켓으로 나눔                |
| `prototype`       | 설계 질문에 답하는 일회용 프로토타입                 |
| `tdd`             | 테스트 우선 개발, 새 테스트의 실패 증거 요구         |
| `arena`           | 여러 모델이 같은 문제를 풀고 서로 심사               |
| `review`          | 병렬 리뷰어 2~4개, 재현 검증, 테스트 증거 누락 지적  |
| `interrogate`     | 인증, 데이터, 돈, 동시성처럼 위험한 변경을 깊게 심문 |
| `council`         | 다른 모델의 독립 리뷰                                |
| `pr`              | PR 작성                                              |
| `babysit`         | CI와 리뷰를 지켜보며 대응                            |
| `takeover`        | 다른 사람이나 에이전트의 PR 마무리, 오래된 PR 현대화 |
| `research`        | 외부 사실을 웹에서 조사하고 출처와 날짜를 밝혀 보고  |
| `principles`      | 엔지니어링 원칙 색인                                 |
| `domain-modeling` | `CONTEXT.md`, ADR, `docs/solutions` 관리             |
| `writing`         | AI 티 없는 영어, 한국어 글쓰기와 GitHub 댓글 형식    |
| `visualize`       | GitHub에는 Mermaid, 대화에는 HTML 페이지로 시각화    |

아이디어 출처는 [PROVENANCE.md](PROVENANCE.md)에 있습니다.
