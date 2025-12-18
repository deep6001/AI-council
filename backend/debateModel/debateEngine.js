import { personalities } from "../persnalities/persnalities.js";
import { debateState } from "./debateState.js";
import { initialAnswer } from "./intialAnswer.js";
import { debateRound } from "./debate.js";
import { shouldWeVote } from "./debate.js";
import { castVote } from "./debate.js";

// export async function runDebate(topic) {

//   debateState.topic = topic;
//   debateState.transcript = [];
//   debateState.lastMessages = {};
//   debateState.round = 0;

//   // STEP 1 — OPENING STATEMENTS
//   for (const p of personalities) {
//     const answer = await initialAnswer(p, topic);

//     debateState.lastMessages[p.name] = answer;
//     debateState.transcript.push({
//       speaker: p.name,
//       text: answer
//     });
//   }

//   const MAX_ROUNDS = 5;
//   let roundCount = 0;

//   // STEP 2 — DEBATE LOOP
//   while (roundCount < MAX_ROUNDS) {
//     roundCount++;

//     for (const p of personalities) {
//       await debateRound(p, personalities);
//     }

//     // Check if majority wants voting
//     let decisions = {};
//     for (const p of personalities) {
//       decisions[p.name] = (await shouldWeVote(p)).decision;
//     }

//     const agree = Object.values(decisions).filter(x => x === "agree").length;
//     if (agree > personalities.length / 2) break;
//   }

//   // STEP 3 — FINAL VOTE
//   let votes = {};
//   for (const p of personalities) {
//     votes[p.name] = await castVote(p, personalities);
//   }

//   // tally
//   let tally = {};
//   for (const v of Object.values(votes)) {
//     tally[v.vote_for] = (tally[v.vote_for] || 0) + 1;
//   }

//   const winner = Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0];

//   return {
//     topic,
//     transcript: debateState.transcript,
//     finalStatements: debateState.lastMessages,
//     votes: tally,
//     winner
//   };
// }

export async function runDebateStream(topic, personalities, res) {
  debateState.topic = topic;
  debateState.transcript = [];
  debateState.lastMessages = {};
  debateState.round = 0;

  function stream(data) {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }

  // STEP 1 — OPENING STATEMENTS
  for (const p of personalities) {
    const answer = await initialAnswer(p, topic);

    const msg = { speaker: p.name, text: answer, type: "initial" };
    debateState.lastMessages[p.name] = answer;
    debateState.transcript.push(msg);

    console.log('msg', msg);

    // stream to UI
    stream(msg);
  }

  const MAX_ROUNDS = 5;
  let roundCount = 0;

  // STEP 2 — DEBATE LOOP
  while (roundCount < MAX_ROUNDS) {
    roundCount++;

    for (const p of personalities) {
      const answer = await debateRound(p, personalities);

      const msg = { speaker: p.name, text: answer, type: "round" };
      debateState.lastMessages[p.name] = answer;
      debateState.transcript.push(msg);

      console.log('msg', msg);
      // stream new message
      stream(msg);
    }

    // ASK PERSONALITIES IF THEY WANT TO VOTE
    let decisions = {};
    for (const p of personalities) {
      decisions[p.name] = (await shouldWeVote(p)).decision;
    }

    const agree = Object.values(decisions).filter(x => x === "agree").length;
    if (agree > personalities.length / 2) break;
  }

  // STEP 3 — FINAL VOTES
  let votes = {};
  for (const p of personalities) {
    votes[p.name] = await castVote(p, personalities);
  }

  // TALLY
  let tally = {};
  for (const v of Object.values(votes)) {
    tally[v.vote_for] = (tally[v.vote_for] || 0) + 1;
  }

  const winner = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
  console.log('winner', winner);
  console.log('tally', tally);
  stream({ type: "final", winner, tally });

  // close stream
  res.end();
}
