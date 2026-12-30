# Sarkari exam prep

A static 150-day preparation website for RSSB computer exams and SSC exams. There is no server, login or database. Each student's progress is saved in their own browser.

## Put it online

On GitHub, `.github/workflows/site.yml` checks every change on `main`. If the repository is public and Pages is set to "GitHub Actions", it then publishes the site by itself. If a check fails, the old site stays online.

For another host, run `npm run build` and upload the whole `dist` folder. Opening `dist/index.html` straight from disk shows Day 1 only, because later days load over the web.

## Change it

Needs Node.js 22 or newer.

```
npm install
npm run dev      # preview while editing
npm run check    # test questions, scoring, revision and planner
npm run build    # rebuild dist/index.html
```

Run `npm run check` before every build. It stops if an answer, quota or score is wrong.

## Where things are

| Path | Contents |
| --- | --- |
| `content/days/` | Written questions for Day 2 onwards |
| `src/data/bank/` | Written questions for Day 1 and the starting bank |
| `src/gen/` | Maths, reasoning and computer question generators |
| `src/data/syllabus.ts` | Subjects, chapters, topics and daily quotas |
| `src/data/exams.ts` | Exam patterns, marks, penalties, timers and sources |
| `src/data/notes.ts` | Formulas, tricks and short notes |
| `src/lib/` | Daily sets, planner, scoring, revision and saving |
| `src/pages/` | The pages |

## Add the next day

1. Run `npm run plan`. It prints the next file name, how many questions each subject needs, the planned topics, topics with no questions yet, and every written question so far.
2. Create `content/days/day-NNN.txt` with 114 lines, one question each. Copy the style of the newest file.
3. Run `npm run check`, fix anything it reports, then commit to `main`.

Each line has 15 fields separated by `~`. Leave a field empty if it does not apply:

`subject~chapter~topic~difficulty~question~Hindi question~correct;wrong;wrong;wrong~explanation~why others are wrong~trick~formula~calc~source~url~date`

- The first option is always the correct one. The site shuffles them.
- Options cannot contain `;` and no field can contain `~`. Write bilingual options as `English|हिन्दी`. Use `\n` for a new line.
- Chapter and topic must match `src/data/syllabus.ts` exactly.
- Maths needs a formula and `calc`, an arithmetic expression whose value equals the correct option, such as `60/400*100`.
- Current affairs needs a source name, link and date.
- Questions per file: maths 10, reasoning 10, English 11, Hindi 7, Rajasthan GK 17, Indian GK 10, science 11, computer 28, current affairs 7, teaching 3.

The site adds 26 computed questions to make 140 new ones, then 60 older ones chosen for each student. Never reorder or delete lines in a published file, because saved progress depends on line order. Correct mistakes in place.

## Known limits

- Clearing browser data deletes progress. Use Profile, then Copy backup.
- Answers are inside the site file, so do not use it for ranked tests.
- Exam patterns came from exam-prep and education sites and still need checking against official notifications.
- Written questions and notes were drafted by AI and have not been reviewed by a teacher.
