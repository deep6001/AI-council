

// export async function debateRound(personality, answers) {
//  console.log("Debate round for:", personality.system)
//  const cleanedAnswers = Object.fromEntries(
//   Object.entries(answers).map(([k, v]) => [k, String(v)])
// );

//   let formatted = JSON.stringify(cleanedAnswers, null, 2);
//   // console.log(formatted)
//   formatted = formatted.replace(/{/g, '{{').replace(/}/g, '}}');

//   const prompt = ChatPromptTemplate.fromMessages([
//     ["system", personality.system],
//     ["user",
//       `You are debating. Here are all answers:${formatted}
//        Comment on (1) weaknesses in others (2) strengths in yours.
//        Max 4 lines.`
//     ]
//   ]);

//   const chain = prompt.pipe(llm);
//   const res = await chain.invoke();
//   return res.content;
// }

import llm from "./model.js";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { debateState } from "./debateState.js";

export async function debateRound(personality, personalities) {

  const opponents = personalities.filter(p => p.name !== personality.name);

  const opponentSummary = opponents
    .map(p => `${p.name}: "${debateState.lastMessages[p.name] || "No message yet."}"`)
    .join("\n");

  const transcriptText = debateState.transcript
    .map(m => `${m.speaker}: ${m.text}`)
    .join("\n");

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", personality.system],

    ["user",
`
Topic: "${debateState.topic}"

Other participants' last messages:
${opponentSummary}

Full debate so far:
${transcriptText}

Your task:
1. Counter ALL opponents' arguments.
2. Point out contradictions or weaknesses.
3. Defend your older points.
4. Stay 100% in character.
5. Max 6 lines.

Now respond:
`
    ]
  ]);

  const out = await prompt.pipe(llm).invoke();

  const text = out.content;

  console.log(`Debate round by ${personality.name} completed:-`, text);

  // Update local debate memory
  debateState.lastMessages[personality.name] = text;
  debateState.transcript.push({
    speaker: personality.name,
    text
  });

  return text;
}

// function extractJSON(text) {
//   const match = text.match(/\{[\s\S]*\}/);
//   if (!match) return null;

//   try {
//     return JSON.parse(match[0]);
//   } catch (e) {
//     return null;
//   }
// }
// export async function shouldWeVote(personality, debateMessages) {
//   const cleanedAnswers = Object.fromEntries(
//   Object.entries(debateMessages).map(([k, v]) => [k, String(v)])
// );


//    let formatted = JSON.stringify(cleanedAnswers, null, 2);
//   // console.log(formatted)
//   formatted = formatted.replace(/{/g, '{{').replace(/}/g, '}}');
//   const prompt = ChatPromptTemplate.fromMessages([
//     ["system", personality.system],
//     ["user",
//       `Based on this debate:\n${formatted}
//        Should the group vote now?\n
//        Reply ONLY in JSON:\n
//        {{
//          "decision": "agree" | "disagree",
//          "reason": "<short>"
//     }}`
//     ]
//   ]);

//   const out = await prompt.pipe(llm).invoke();
//   return extractJSON(out.content);   // decision + reason
// }





function extractJSON(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;

  try {
    return JSON.parse(match[0]);
  } catch (e) {
    return null;
  }
}

export async function shouldWeVote(personality) {
  const history = debateState.transcript
    .map(m => `${m.speaker}: ${m.text}`)
    .join("\n");

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", personality.system],
    ["user",
`
Based on the debate so far:

${history}

Should the group stop debating and start voting?

Respond ONLY in JSON:
{{
  "decision": "agree" | "disagree",
  "reason": "<short>"
}}
`
    ]
  ]);

  const out = await prompt.pipe(llm).invoke();
  return extractJSON(out.content);
}


export async function castVote(personality, personalities) {

  const finalStatements = personalities.reduce((acc, p) => {
    acc[p.name] = debateState.lastMessages[p.name] || "";
    return acc;
  }, {});

  const formatted = JSON.stringify(finalStatements, null, 2)
    .replace(/{/g, "{{")
    .replace(/}/g, "}}");

  const prompt = ChatPromptTemplate.fromMessages([
    ["system",
`
You are a STRICT and UNBIASED jury personality.
You judge ONLY on:
1. Logic
2. Evidence
3. Clarity
4. Persuasiveness

Your vote MUST be objective.
`],

    ["user",
`
Here are the FINAL answers:

${formatted}

Vote for the strongest answer.

Respond ONLY in JSON:
{{
  "vote_for": "<name>",
  "reason": "<short>"
    }}
`
    ]
  ]);

  const out = await prompt.pipe(llm).invoke();
  return extractJSON(out.content);
}








// export async function castVote(personality, answers) {

//   answers= shuffle(answers);

//   const randomness = Math.random().toString(36).slice(2, 8);

//   const cleanedAnswers = Object.fromEntries(
//     Object.entries(answers).map(([k, v]) => [k, String(v)])
//   );

//   let formatted = JSON.stringify(cleanedAnswers, null, 2);
//   formatted = formatted.replace(/{/g, "{{").replace(/}/g, "}}");

//   const prompt = ChatPromptTemplate.fromMessages([
//     [
//       "system",
//       `
// You are a STRICT and UNBIASED jury member.
// session id: ${randomness}
// You DO NOT favor personalities based on name, style, or alignment.
// You vote ONLY based on:
// 1) Clarity
// 2) Logical strength
// 3) Evidence or reasoning quality
// 4) Relevance to the topic

// RULES:
// - You MUST judge each answer fairly and without emotion.
// - You CANNOT vote based on personal preference.
// - You MAY vote for yourself ONLY if your answer is objectively the strongest.
// - You MUST choose exactly 1 winner.
// - Response must be STRICT JSON only.
//       `,
//     ],

//     [
//       "user",
//       `
// Here are all final answers:

// ${formatted}

// Evaluate ALL answers using the rules above.
// Vote for the BEST and MOST LOGICAL answer.

// Respond ONLY in STRICT JSON:

// {{
//   "vote_for": "<name>",
//   "reason": "<short explanation why this answer is the strongest>"
// }}
//       `,
//     ],
//   ]);

//   const out = await prompt.pipe(llm).invoke();
//   return extractJSON(out.content);
// }

