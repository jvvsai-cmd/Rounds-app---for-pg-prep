# Rounds

An open-source learning app for orthopaedics. One place where a postgraduate can prepare for the exam, and where a practising orthopaedician can look something up, revise quickly, or spend free time learning.

## Vision

- **Learning first.** Chat and sharing exist to support learning, not the other way round.
- **One index for the whole syllabus.** Topics follow the NBEMS DNB and NMC MS orthopaedics curricula, split by suggested residency year.
- **Reliable, credited sources.** Free videos play in the app from named public channels. Notes and questions are original summaries, never copied text. Where no free video exists, notes and reading links fill the gap.
- **Concepts and surgery.** Lectures explain the topic. A separate surgical-technique layer shows how it is done.
- **Made for short sessions.** Daily goal, spaced review of missed questions and an "up next" suggestion keep a few minutes a day useful.
- **No patient data.** The app never asks for patient details.

## Run it

Needs Node 20. The app itself has no dependencies. Only the optional AI guide with Claude needs `npm install`.

```
cp config.example.json config.json   # add your Google client ID
node server.js                        # http://localhost:4173
node --test                           # run the tests
node tools/verify-videos.js           # check every video still exists and can be embedded
```

## Specialities

A switch in the header moves between Orthopaedics, General Medicine, Psychiatry, General Surgery, ENT and Ophthalmology. Every speciality has a syllabus index by theory paper and suggested year, based on the NMC postgraduate guidelines, with a starter library.

| Speciality | Videos | Notes and questions |
|---|---|---|
| Orthopaedics | yes | yes |
| General Medicine, Psychiatry | many topics (`src/videos-spec.js`) | most topics (`src/med-notes-*.js`, `src/psy-notes-*.js`); topics added later do not have them yet |
| General Surgery, ENT, Ophthalmology | not yet | not yet |

The grouping, years, paper placing and the text are our own and need review by someone in that speciality. Videos in `src/videos-spec.js` were picked by title and channel and have not been watched through.

To add a speciality, write a `src/syllabus-<name>.js` file and add one entry in `src/specialties.js`. Videos, notes, questions and previous-year questions attach to any of them by topic id.

## AI guide (optional)

The Ask tab is free with no setup. A resident types a question, and Rounds copies it with orthopaedic study instructions and opens their own ChatGPT or Gemini account to paste it into. The server receives nothing, and that service's free limits and data policy apply.

Optionally, someone willing to pay can turn the tab into a chat inside the app that searches the web and points to matching topics, by giving the server an API key from OpenAI (the ChatGPT models) or Anthropic (Claude). The rest of this section is about that paid option.

With OpenAI, create a key at platform.openai.com. A ChatGPT Plus subscription does not include one; API use is billed separately. In PowerShell:

```
$env:OPENAI_API_KEY = [System.Net.NetworkCredential]::new('', (Read-Host 'Paste OpenAI key' -AsSecureString)).Password
node server.js                           # prints "AI guide is on"
```

With Claude instead: run `npm install` once, set `ANTHROPIC_API_KEY` the same way, and start the server. If both keys are set, OpenAI is used.

- The key is read only from the environment and sent only to its provider. It is never stored, logged or sent to the browser.
- **Cost falls on the key owner.** Each question uses the model and up to 3 web searches. Limits: 15 questions an hour and 40 a day per person, 1000 a day for the whole server.
- Set `GUIDE_MODEL` to choose the model. OpenAI: `gpt-6.2-sol` (default), `gpt-6.3-astra` (stronger, about four times the token price) or `gpt-6-luna` (cheapest). Claude: `claude-opus-5-5` (default) or `claude-sonnet-5-5`.
- Questions are sent to the provider. The server refuses questions that hold patient identifiers, and the screen tells people not to type any.
- Answers are not reviewed by a senior. The guide is told to say when it is unsure, to cite web pages and to point to a textbook for exam-critical facts.

## Content rules

- Notes and MCQs are written from standard textbook knowledge and need review by a senior before residents rely on them. Report errors in the app.
- Videos are added only after an oEmbed check confirms they exist, can be embedded and belong to the credited channel.
- Paid courses (DocTutorials, PrepLadder, Marrow, Conceptual Orthopedics app) are not copied or embedded.

## Status

The syllabus years are a suggested plan, not official.

Done: syllabus index (199 topics), lecture and surgical-technique videos, notes and 394 MCQs, spaced review, mock test, mistakes and saved questions, mini player with resume and next-video, guide (thesis, exam tips, training plan, careers), previous-papers index, spam and abuse filter for shared text.

Discord community: `tools/setup-discord.js` builds the server (channels by subject, rules, Moderator role, AutoMod filters) and the Discuss tab links to it. See COMMUNITY.md.

Question bank: residents add single remembered exam questions with university, year and paper; repeats are merged so frequency shows; 78 exam-style practice questions from us (not claimed as asked). Whole papers are never stored.

Practice questions: 888 original MCQs (plus 78 exam-style practice questions), at least four for every one of the 222 topics. This includes a practical-exam section (17 topics): instruments, implants, radiograph spotters, examination routines, procedures and common cases. A senior should review them before residents rely on them.

Previous-year question bank and Papers section cover NTRUHS, KNRUHS, MUHS, TNMGRMU, DNB (NBEMS), KUHS (Kerala), Delhi and MPMSU (Madhya Pradesh). Questions are added by residents, not copied from papers.

Planned: value-add categories.

Previous papers are university property. The Papers section links to the university or host and never copies a paper.

## Licence

- Code: MIT, see `LICENSE`.
- Notes, questions and syllabus: CC BY-SA 4.0, see `LICENSE-CONTENT.md`.
- Linked videos belong to their creators.
