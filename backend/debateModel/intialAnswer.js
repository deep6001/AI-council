// import { ChatPromptTemplate } from "@langchain/core/prompts";
// import llm from "./model.js";

// export async function initialAnswer(personality, topic) {
//   const prompt = ChatPromptTemplate.fromMessages([
//     ["system", personality.system],
//     ["user", "Topic: {topic}\nGive your best answer in your own style."]
//   ]);

//   const chain = prompt.pipe(llm);
//   const res = await chain.invoke({ topic });
//   console.log('initialAnswer response Succesfully');
//   return res.content;
// }
import { ChatPromptTemplate } from "@langchain/core/prompts";
import llm from "./model.js";

export async function initialAnswer(personality, topic) {

  const prompt = ChatPromptTemplate.fromMessages([
    ["system", personality.system],
    ["user",
      `
Topic: "${topic}"
Give your opening argument in your own personality style.
Maximum 6 lines.
      `
    ]
  ]);

  const out = await prompt.pipe(llm).invoke();
  console.log(`Initial answer by ${personality.name} completed:-`, out.content);
  return out.content;
}
