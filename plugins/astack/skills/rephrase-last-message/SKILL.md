---
name: rephrase-last-message
description: Restate your last message in plain words, with the context the user is missing. Use when a technical answer did not land.
argument-hint: "[the part that did not land]"
disable-model-invocation: true
---

# Rephrase last message

The user did not follow your last message. Say it again so they understand it on the first read.

Rephrase the last message you sent before this command. If the user names a part, rephrase only that part. Do not run tools, redo the work, or add findings. The one exception is reading the repo's `CONTEXT.md`, or the area's `docs/contexts/<area>/CONTEXT.md`, when the message used domain terms.

## Steps

1. **Say where we are.** In one or two sentences, give what we were trying to do and what step the message was about. Write for someone who stepped away and came back.
2. **Lead with what it means for them.** Give the result, decision, or problem first, then the reason.
3. **Swap jargon for plain words.** Replace internal names, flags, and shorthand you made up with what they do. When the user will see a term again, such as in a diff, an error, or a question you are about to ask, keep it and explain it once. Use the project's terms from `CONTEXT.md`, not synonyms.
4. **Write short.** One idea per sentence, active voice, common words. In English, follow ASD-STE100 Simplified Technical English: sentences under 20 words, one instruction per sentence, and one meaning per word. In Korean, short sentences still keep their particles and endings.
5. **Keep every fact that matters.** Keep numbers, risks, decisions, open questions, and any file or command the user must act on. Drop paths, logs, and details the user does not need to decide or act.
6. **End with what you need.** If the original asked for a decision, restate it as one clear question with the options. If nothing is needed, stop.

## Style

- Make it shorter than the original. If it comes out longer, you added context the user did not need.
- Skip the preamble. No apology, no `쉽게 말하면`, no restating the request.
- Use an analogy only when it maps exactly. A loose analogy teaches the wrong model.
- Write full sentences even if a terse output style is on. This message exists because the compressed one did not work.

## Language

Reply in the language of the conversation and follow `../writing/SKILL.md`. For Korean, also read and follow `../korean-writing/SKILL.md`.

## Example

The original message:

> `useEffect` deps에 객체 리터럴이 들어가서 매 렌더마다 참조가 바뀌고 effect가 무한 재실행됩니다. `useMemo`로 감싸면 됩니다.

The rephrase:

> 같은 작업이 끝없이 반복되던 원인을 찾았습니다. 화면을 그릴 때마다 설정값 객체를 새로 만들고 있어서 React는 매번 값이 바뀌었다고 보고 그 작업을 다시 실행합니다. `useMemo`로 감싸서 설정값을 한 번만 만들고 계속 다시 쓰게 하면 반복이 멈춥니다.

The rephrase keeps `useMemo` because the user will see it in the diff. It drops `deps` and `참조` because the user needs neither to follow the fix.
