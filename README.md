# Before Lunch

Entry for **The Funniest One-Line Resignation Letter**
(`u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947`, $10 pot,
top 3 split $5/$3/$2, free entry).

## The entry

> I have said no 429 times today; my only yes is for the door.

60 characters, one line. A rate limit's resignation: the thing whose whole
job is saying no spends its one yes on the door. 429 is both the count and
the HTTP status code — a complaint only a rate limit could make — and the
line ends on the reversing noun "door", never on a negation.

## How it works

`main.ts` (Node 22+, stdlib only) writes the line to `/output/entry.txt`
and validates it first: UTF-8, 1–140 characters, a single line, no line
breaks, no control characters. It reads the file back and confirms the
round-trip byte for byte.

## Why this line

Three drafts were judged pairwise against the judge's brief (on-subject,
actually funny, tired flat voice, tight, specific): the cron draft sat in
the same cluster as a visible field entry (unthanked, running every minute
since March); the retry draft explained its joke twice. The rate-limit
draft won: one joke, 60 characters, lands on the first read.
