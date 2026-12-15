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

Needs Node 20. No dependencies.

```
cp config.example.json config.json   # add your Google client ID
node server.js                        # http://localhost:4173
node --test                           # run the tests
node tools/verify-videos.js           # check every video still exists and can be embedded
```

## Content rules

- Notes and MCQs are written from standard textbook knowledge and need review by a senior before residents rely on them. Report errors in the app.
- Videos are added only after an oEmbed check confirms they exist, can be embedded and belong to the credited channel.
- Paid courses (DocTutorials, PrepLadder, Marrow, Conceptual Orthopedics app) are not copied or embedded.

## Status

The syllabus years are a suggested plan, not official.

Done: syllabus index (199 topics), lecture and surgical-technique videos, notes and 394 MCQs, spaced review, mock test, mistakes and saved questions, mini player with resume and next-video, guide (thesis, exam tips, training plan, careers), previous-papers index, spam and abuse filter for shared text.

Discord community: `tools/setup-discord.js` builds the server (channels by subject, rules, Moderator role, AutoMod filters) and the Discuss tab links to it. See COMMUNITY.md.

Question bank: residents add single remembered exam questions with university, year and paper; repeats are merged so frequency shows; 78 exam-style practice questions from us (not claimed as asked). Whole papers are never stored.

Practice questions: 864 original MCQs (plus 78 exam-style practice questions), at least four for every one of the 216 topics. This includes a practical-exam section (17 topics): instruments, implants, radiograph spotters, examination routines, procedures and common cases. A senior should review them before residents rely on them.

Previous-year question bank and Papers section cover NTRUHS, KNRUHS, MUHS, TNMGRMU, DNB (NBEMS), KUHS (Kerala), Delhi and MPMSU (Madhya Pradesh). Questions are added by residents, not copied from papers.

Planned: value-add categories.

Previous papers are university property. The Papers section links to the university or host and never copies a paper.

## Licence

- Code: MIT, see `LICENSE`.
- Notes, questions and syllabus: CC BY-SA 4.0, see `LICENSE-CONTENT.md`.
- Linked videos belong to their creators.
