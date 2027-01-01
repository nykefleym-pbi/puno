# Where the sounds come from

Every sound is cut and layered from recordings in the public domain (CC0 1.0): no credit is owed, and they may be used in anything. None of them is made by a computer.

| Files | What was recorded | From |
| --- | --- | --- |
| `lata-*` | metal pots that are hit, over a hit tin | Kenney, RPG Audio and Impact Sounds |
| `kawayan-*` | a hollow wood block, played lower. **Not bamboo**: no free recording of bamboo was found | Versilian Studios, VCSL |
| `kawayan-bukas` | the same, with a twig that snaps and wood that is chopped | VCSL and OpenGameArt |
| `kahon-*` | a cajon, the wooden box that is played by hand, with light wood | VCSL and Kenney, Impact Sounds |
| `kahon-bukas` | the same, with a door that creaks | VCSL and Kenney, RPG Audio |
| `baboy-*` | porcelain that is tapped, and for `baboy-bukas` also dishes | Freesound (FSD50K) and OpenGameArt |
| `oink-*` | a pig | Freesound (FSD50K) |
| `barya-*` | coins in a hand | Kenney, RPG Audio |
| `papel-*` | paper | OpenGameArt |
| `tansan-*` | a small piece of metal that falls and rolls. **Not a bottle cap**: no free recording of one was found | Freesound (FSD50K) |
| `magnet` | a metal latch that snaps shut | Kenney, RPG Audio |
| `dikit-*` | something wet that is squeezed | OpenGameArt |
| `pahina`, `pihit` | a page that is turned, a metal click | Kenney, RPG Audio |

The calendar has no recordings of its own: it uses `papel-*`, and `pahina` when it is opened. The plastic bottle uses `kahon-*` and `kahon-bukas`. **Not plastic**: that is still to be recorded.

Kenney is at kenney.nl, VCSL at github.com/sgossner/VCSL. The recordings were taken from the npm packages `game-sound-effects` 0.2.6 and `@nice2dev/assets-audio` 1.1.0, which list the license of each file.

## The music

`himig.mp3` (goes round for as long as the app is open) and `saya.mp3` (when an alkansya opens) were written for Punô. They are played by the MuseScore General sound font through FluidSynth: ukulele, kalimba, nylon guitar, mandolin, upright bass, strings and light hands. The sound font is MIT licensed, with parts in the public domain:

> MuseScore General: Copyright (c) 2018-2021 S. Christian Collins. Fluid (R3) Mono: Copyright (c) 2014-2017 Michael Cowgill. Fluid (R3): Copyright (c) 2000-2002, 2008 Frank Wen.

`himig.mp3` holds a quarter of a second of its own other end on both sides, so it can go round without a seam: `src/tunog.js` plays it from 0.25 s, for 32 bars at 98 beats a minute.
