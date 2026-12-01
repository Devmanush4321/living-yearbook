# living-yearbook

*A college that remembers itself.*

A closed community for a college, where today's discussions become a memory that each new batch inherits. Seniors just talk and share as normal; the site files it by semester and shows it to juniors when they reach that same point.

> A personal portfolio project, currently in early design.

## The problem

At many government engineering colleges, seniors and juniors have little real interaction. Each batch learns the same things the hard way, and shy students lose the most. Student wikis exist mostly at top institutes and tend to go stale. Mentoring platforms mostly match mentors or network alumni. Group chats forget everything.

## The idea

**Chat is how things get in. Memory is what the college keeps.**

- Students post in a closed room, with a label on each post (Note, Failure, Project, Question).
- Every post is stamped with its semester and date automatically.
- When a new semester starts, a popup says "here is what your seniors were talking about at this point last year", and opens that semester's section.
- Failures are always kept, because what went wrong is the advice that is hardest to find.

## What a student sees

1. Sign up with a room code, a college ID and a password.
2. Land on the room feed: posts with labels, newest first, and one pinned post per semester.
3. Write a post, pick a label, and it is saved under the current semester.
4. At the start of a new semester, a popup opens last year's posts from the same semester.

## How it differs from a group chat

Chat disappears and belongs to whoever made the group. Here, labelled posts are kept by semester, failures are always kept, and the room belongs to the college, not to one batch.

## Design principles

- Works on records and conversations that already exist
- Advice is shown by semester, not searched for
- Closed to the college, so it stays relevant
- Works on weak internet
- Simple and free for the prototype

## How it is built: three stages

Each stage starts only after the one before it is actually being used.

| Part | Stage 1: Barebone | Stage 2: Middle | Stage 3: Polished |
|---|---|---|---|
| **Who is in** | Some known seniors and juniors | One department plus a few clubs | Whole college, with batches, rookies and alumni |
| **Rooms** | One builder room | Department room, a few club rooms | Batch, department, club and college rooms |
| **Joining** | You create the accounts or share one invite code | Room codes and a named approver | Expiring department codes, approver, college email if it exists |
| **Posts** | Title, text, one label (Note, Failure, Project, Question) | Same, with the semester stamp shown to readers | Full shared tags: skills, equipment, outcome, failure reason, builds-on, credit |
| **Semester memory** | The site stamps each post with its semester | Popup and memoir section for each semester | The same, built from several batches |
| **What gets remembered** | All labelled posts | Moderators pick "keep for next batch"; failures always kept | "This helped me" ranking, faculty "checked" tick, failures always kept |
| **Projects** | Posts labelled Project | Project posts with a handover template | One-page handover, v1 then v2, original team credited, published with consent |
| **Failure archive** | Posts labelled Failure | Searchable list of Failure posts | Archive with the reason each thing failed |
| **Roadmap and labs** | Not yet | Not yet | Semester roadmap, lab and equipment guide |
| **Flags and gaps** | Not yet | Not yet | Skill-gap map, flags for projects nobody continued and unused equipment (for the HoD) |
| **Personal page** | Not yet | Basic profile | Dashboard with skills, a career path, alumni cards |
| **On the phone** | Mobile-friendly site | Installable on the home screen | Works offline on weak internet |
| **Rules and safety** | You as the only admin | Moderators can hide posts, anonymous posting | Full moderation and privacy rules |

What each stage answers:

1. **Barebone:** will people use it?
2. **Middle:** does it feel like a memory, not just a chat?
3. **Polished:** can the college rely on it?

## Planned stack

- **Website:** plain HTML, CSS and JavaScript, installable on a phone
- **Login, database and access rules:** Supabase (free plan)
- **Hosting:** GitHub plus a free static host

## Privacy

This repository holds code and documentation only, never student data or secret keys. Names are optional, there are no individual marks, and posts stay behind a college-only login.

## Roadmap

- [x] Idea and design direction
- [ ] Room, login and feed designed on paper
- [ ] Stage 1 build: plain page, then online, then database, login, feed
- [ ] Try it with the builder room
- [ ] Stage 2: semester memoir
- [ ] Stage 3: projects, archive, roadmap, dashboard

Open source.
Author Tatsat Dey
