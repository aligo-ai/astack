# 출처

astack은 하나의 문체로 새로 쓴 스킬 모음입니다. 아래 자료를 참고했습니다. 커밋은 날짜를 적은 날에 읽은 버전이며(날짜가 없으면 2026-11-02), 나중에 비교할 때 기준으로 씁니다. 업스트림을 자동으로 추적하지는 않습니다.

| 자료 | 커밋 |
|---|---|
| [mattpocock/skills](https://github.com/mattpocock/skills) (2026-12-10) | `1fffdf0` |
| [backnotprop/pstack](https://github.com/backnotprop/pstack) ([cursor/plugins/pstack](https://github.com/cursor/plugins/tree/main/pstack)의 미러, 업스트림 0.15.51) (2026-12-10) | `d2a8892` |
| [t3dotgg/tstack](https://github.com/t3dotgg/tstack) (2026-12-10) | `1a1d7b0` |
| [chhoumann/t3-pstack](https://github.com/chhoumann/t3-pstack) (2026-12-10, 2.11.0) | `049a19e` |
| 사내 저장소의 `.agents/skills` (2026-12-10, `dev`) | `afde43b4` |
| [snflkd/fluent-korean](https://github.com/snflkd/fluent-korean) (2026-12-10) | `ce8683f` |
| [epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai) (2026-12-10, v2.5.4) | `06e8c3d` |
| [NomaDamas/k-skill](https://github.com/NomaDamas/k-skill) (2026-12-10) | `4e3bb06` |
| [DaleSeo/korean-skills](https://github.com/DaleSeo/korean-skills) (2026-12-10) | `ae12ba2` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (2026-12-10) | `5feb474` |
| [BuilderIO/skills](https://github.com/BuilderIO/skills) (2026-12-10) | `82eb22d` |
| [humanlayer/skills](https://github.com/humanlayer/skills) (2026-12-10, `visual-pr` 파일 변경 없음) | `4d69d20` |
| [tigerbeetle/tigerbeetle](https://github.com/tigerbeetle/tigerbeetle)의 `docs/TIGER_STYLE.md` (2026-12-10, 파일 변경 없음) | `3f5893b2` |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (2026-12-14, v2.6) | `049fc8b` |

| astack | 가져온 아이디어 |
|---|---|
| `work` | pstack `poteto-mode`의 라우팅, 첫 메시지 재진술, 플레이북. tstack `full-send`의 증명 규칙. Matt `implement`(#1548)의 이슈에 연결된 원 스펙 함께 읽기. aiforui.dev "Build something new" 워크플로(2026-11-29 갱신)의 교정 저장 단계를 보고 끝의 `retro` 제안 한 줄로. |
| `work` 플레이북 `bug` | Matt `diagnosing-bugs`의 피드백 루프, 최소화, 태그 로그. pstack `bug-fix`(회귀 가설을 이력에서 시작). |
| `work` 플레이북 `feature` | pstack `feature`를 그대로: `architect`(`references/shape.md`), throughput checkpoint, 형태가 여러 개면 `arena`로 위임. |
| `work` 플레이북 `refactor` | pstack `refactoring`. |
| `work` 플레이북 `investigate` | pstack `investigation`. Matt `research`의 1차 자료 원칙. |
| `work` 플레이북 `perf` | pstack `perf-issue`, `benchmark-checklist`. |
| `work` 플레이북 `parallel` | Matt `implement-spec`의 프론티어와 머저. t3-pstack 2.10.2의 미차단 작업 같은 턴 시작과 대기 시 깨울 주체 명시. |
| `grill` | Matt `grilling`을 거의 그대로(#1553 사실 조회 전 조기 질문 금지, #1574 종료 전 필수 사실 조회 완료 포함). |
| `pr` | tstack `file-pr`(임시 재현 증거와 `Tests kept: none` 기록 포함). Matt `pr`의 템플릿과 요약 뷰(Dex Horthy의 `show-me`를 출처로 밝힘). |
| `references/dispatch.md` | t3-pstack의 위임 규칙(2.10.2의 미차단 작업 같은 턴 위임과 깨울 주체 기록, 정지 보고 포함). tstack의 도구 존재 기반 폴백. pstack `worker.md`(0.15.43)의 자식 규칙(사람에게 묻지 않고 되돌릴 수 있는 선택은 직접 하기, 브리프 기준 위에 관문 더하지 않기, PR은 ready로 열기). pstack 0.15.43의 역할 은퇴에 맞춘 축소(`hardest tasks`와 `how`, `why`, `retro`의 하위 역할을 없애고 `how` 하나로 합침). |
| `references/specs.md` | 사내 스펙 워크플로를 파일 하나로 축소. |
| `wayfinder` | Matt `wayfinder`의 지도 작성. |
| `prototype` | Matt `prototype`. 사내 프로토타입 스킬의 일회용 원칙과 UI 시안 첫머리 비교 질문 표시. |
| `arena` | pstack `arena`, `architect`의 모델별 경쟁과 교차 심사. Matt `design-an-interface`의 design mode(후보별 제약, 깊이 우선 선택). |
| `review` | Matt `code-review`의 표준 축과 목표 축 분리. 사내 리뷰 절차의 병렬 리뷰어. |
| `interrogate` | pstack `interrogate`. pstack의 blast radius, thermo 리뷰. |
| `council` | t3-pstack의 council 예산과 원장. tstack `council`의 도착 순 처리(결과가 오는 대로 검증, 마지막 결과 뒤에 수정, non-blocking 멤버는 기다리지 않음)와 `references/testing.md` 기준을 따르는 테스트 요청 판별. |
| `babysit` | tstack `babysit-pr`. `scripts/pr-wait`는 원본을 복사한 뒤 기본 모드를 `green`으로 바꾸고 `any-change` 모드와 `--interval` 옵션을 뺌. t3-pstack 2.6.1의 watch 등록 후 바로 읽기와 위임된 자식의 대기 보고. pstack `watch-pr`의 제어 문자 제거(cursor/plugins#1194). |
| `full-send` | tstack `full-send`. 다섯 항목 머지 게이트 포함. |
| `takeover` | tstack `takeover`, `modernize`. |
| `how` | pstack `how`. t3-pstack 2.8.1의 단일 자식(탐색과 설명을 한 번에). |
| `why` | pstack `why`, `code-archaeology`, 인식론 규칙. pstack 0.15.42의 기록 우선 원칙(커밋과 PR 논의를 먼저 읽고, 기록이 빈약할 때만 다른 출처로 확장). pstack 0.15.49 `why`의 팬아웃 제거(조사자와 합성자 없이 직접 기록을 읽음). |
| `research` | Matt `research`의 1차 자료 원칙. Anthropic `deep-research` 스킬의 하위 주제 분할, 노트 형식, 호출 예산(2026-11-04에 읽음). |
| `retro` | Matt `retro`. pstack `reflect`, `correct`. pstack 0.15.49 `reflect`의 단일 패스. Emil `learn-taste`(2026-12-02에 `cdc447a`에서 읽음)의 교정 신호(직접 고친 파일, 반복된 넛지, 되돌리기, 확인된 선택), 말하지 않은 이유는 inferred로 표시, 다른 컴포넌트에도 통하는 가장 좁은 규칙, 실패한 규칙은 더 엄격하게 고치기. 스킬과 `DESIGN.md`는 가져오지 않음. |
| `setup` | t3-pstack `setup-pstack`. pstack 0.15.43의 xhigh 상한(`unlimited` 예산 제거). 사내 설정 관례. |
| `principles` | pstack `principle-*` 스킬을 색인 하나와 잎 문서 19개로 통합. `assert-invariants`는 아래 별도 행. |
| `principles` 잎 `assert-invariants` | TigerBeetle `TIGER_STYLE.md`의 assertion 규칙(양성 공간과 음성 공간 분리, 쌍 assertion, 쪼개기)과 상한 규칙. "함수당 assertion 2개" 같은 밀도 숫자는 가져오지 않음. |
| `tdd` | Matt `tdd`. pstack `principle-test-behavior-not-implementation`. |
| `references/testing.md` | pstack `create-formal-verification-skill`의 "show each property failing on a broken variant"(오라클 증거)와 "findings stay findings"(약화 금지). tstack `full-send`(`1a1d7b0`)의 임시 재현 증거와 영구 테스트 보존 기준 분리. Meta ACH(arXiv 2501.12862)의 "kills a mutant" 기준(Stryker 생존 변이 처리). fast-check 문서의 `{ seed, path }` 재현. Resonate의 같은 seed 두 번 실행해 로그 비교(시뮬레이션). |
| `domain-modeling` | Matt `domain-modeling`(정의 안의 다른 용어 굵게 쓰기 포함). 사내 solution-notes 규칙. |
| `writing` | pstack `unslop`. tstack `leaving-pr-comments`. |
| `writing` 한국어 모드 | fluent-korean의 문장 완결 규칙과 예시. im-not-ai의 A~J 분류, 심각도, 과교정 방지 규칙(서법 보존, 밀도 기준 판정). k-skill `korean-humanizer`의 압축 분류표와 자가 점검. im-not-ai 재작성 플레이북의 역주입 금지와 비대칭 해소. DaleSeo `humanizer`의 쉼표 신호(KatFishNet), `style-guide`의 용어, 목록, 숫자의 일관성, `grammar-checker`의 잦은 맞춤법 오류. im-not-ai v2.4.8 C-8의 대구 해체 때 대조나 인과 표지 하나 남기기. im-not-ai v2.5.4의 H-4 재진술 `즉` 보존과 인과 `그래서` 전환, D-14(X-04) 근거 없는 평가문 원문 유지, C-13 단언형 헤딩 축약 시 주장 이동. im-not-ai v2.5.4 어휘 사전(1.5) 197개 중 126개(기존 L-53, L-78, X-04 정정과 기술 문서 직역 및 웹 어휘 14개 추가)와 사용 규칙(문맥 판단, 일괄 치환 금지, 직접 인용 제외, 윤문이 사전 낱말을 새로 들이지 않기)(`references/korean-lexicon.md`). |
| `rephrase-last-message` | pstack `bro`(2026-11-04에 `ecec42a`에서 읽음). Matt `wait-what`의 맥락 보충, Simplified Technical English, 용어집 사용. |
| `reframe` | pstack `reframe`(0.15.47). |
| `sharpen` | pstack `sharpen`(2026-12-14에 `d2a8892`에서 읽음). 인자가 없으면 직전 메시지를 다듬기, 네 답과 다시 쓴 프롬프트만 돌려주기, 실험으로 못 가리는 선택을 사용자 질문으로 남기기는 astack에서 더함. |
| `handoff` | Matt `handoff`(임시 디렉터리 저장, 산출물은 경로로만 참조, 추천 스킬, 민감 정보 가림, 인자는 다음 세션의 초점). Anthropic "Prompting best practices"의 새 컨텍스트 창 시작 지시(`git log`와 진행 파일 읽기, 기본 테스트 먼저 실행), 지시에 이유 붙이기, 과한 강조 줄이기, 맥락 없는 동료 테스트(2026-11-10에 읽음). OpenAI 최신 모델 가이드의 우선순위 명시, 명시적 요구와 해석 분리, 핵심 먼저 쓰기(2026-11-10에 읽음). |
| `ask` | Matt `ask-matt`(2026-11-30에 `255351f`에서 읽음)의 흐름 지도, 스킬 설명 전에 해당 SKILL.md 읽기, 사용자 호출 스킬이 스킬 목록에 없어도 설치된 것으로 보기, 단계 경계의 다섯 선택지와 순서. Emil `ask-emil`(2026-11-30에 `cdc447a`에서 읽음)의 스킬 하나만 추천하고 지도 전체를 나열하지 않기. |
| `visualize` | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design/tree/049fc8b58d4063bf6727c540805edfcf9fe1ad44/skills/diagram-design) 전체(342개 파일)를 그대로 가져와 `plugins/astack/skills/visualize/`에 내장함. 원본 `SKILL.md` 본문 전체는 `references/diagram-design.md`로, 54개 다이어그램 유형 가이드·시맨틱 패턴·스타일 가이드·프리셋·프리미티브·임포트/익스포트 문서(`references/` 76개), HTML 템플릿 6종·아이콘 갤러리·예제 246종(`assets/` 253개), 검증·추출·내보내기 스크립트(`scripts/` 12개)를 원본 그대로 포함함. 라이선스 고지(`LICENSE.diagram-design`, `THIRD_PARTY_LICENSES.diagram-design.md`) 포함. `SKILL.md`는 astack의 대상별 형식 분기(GitHub Mermaid와 대화 HTML), `writing` 연동, `web-ui` 우선순위, T3 Code 미리보기 규칙을 연결하는 진입점 역할을 맡음. BuilderIO `visual-plan`, `visual-recap`의 아이디어(변경을 줄 단위보다 높은 수준에서 파일 맵, 바뀐 흐름, 주석 단 핵심 hunk로 보여 주기, 캔버스와 프로토타입의 ID와 라벨 공유). 호스팅 Plan 앱과 `@agent-native/core` 의존성은 가져오지 않음. humanlayer `visual-pr`의 바뀐 부분만 보여 주는 원칙. Claude Code Artifact 도구의 페이지 규칙(`:root` 색 토큰과 다크 모드 재정의, 휴대폰 너비에서 페이지 가로 스크롤 없음). |
| `agents/` 리뷰어 4개, `researcher` | 사내 리뷰 에이전트 구조. pstack `deslop`, `comment-sicko`. Martin Fowler의 코드 스멜 목록. `researcher`는 `research`와 같은 출처. |
| `web-ui` | 사내 UI/UX 가이드라인. Refactoring UI, Web Interface Guidelines. Emil `emil-design-eng`, `animate`, `animation-performance`, `remove-animations`의 모션 원칙(도구 선택 순서, 속성 비용 단계, Motion 14.2 하드웨어 가속, 제거 시 위험 요소). `mobile-native`의 모바일 웹 수정. `break-ui`의 최악 데이터 카탈로그와 실패 신호(`references/worst-case-data.md`). `apple-design`의 스프링 기본값, 반투명 레이어, 크기별 자간. `pick-ui-library`의 Base UI 전환. `choreograph`의 역할 배정, 쌍마다 함께, 겹침, 순서 판단, 컨테이너당 진입 하나, 불균일 stagger, 레시피(`references/choreography.md`). Emil #51의 사실 정정(composite 단계는 `transform`과 `opacity`뿐, CSS 애니메이션은 이 두 속성일 때만 compositor에서 실행, `drop-shadow`는 브라우저마다 측정). Emil `remove-animations`(2026-12-02에 `cdc447a`에서 읽음)의 남긴 것과 그 이유 보고, 고아가 된 `@keyframes`와 import 정리. 300ms 상한의 모달과 토스트 예외는 가져오지 않음. |
| `web-review` | 사내 프런트엔드 엔지니어링 리뷰와 UX 리뷰. Emil `review-animations`의 수정 우선순위, `break-ui`의 최악 데이터 점검, `choreograph`의 부모 진입과 자식 stagger 중복 지적. Emil `find-animation-opportunities`(2026-12-02에 `cdc447a`에서 읽음)의 순간 이동 콘텐츠 찾기를 `nit` 등급으로. Emil `interrupt-ui`와 `fix-layout-shift`(2026-12-10에 `5feb474`에서 읽음)의 바뀐 흐름 한정 중간 중단 점검과 느린 네트워크 레이아웃 이동 점검. |
| `effect-backend` | 사내 백엔드 구현 체크리스트와 엔지니어링 리뷰. `references/testing.md`의 assertion 규칙은 TigerBeetle `TIGER_STYLE.md`, `references/simulation.md`의 같은 seed 두 번 실행 비교는 Resonate. |
| 마켓플레이스 구조 | t3-pstack. |

서드파티 고지는 [NOTICE.md](NOTICE.md)에 있습니다.
