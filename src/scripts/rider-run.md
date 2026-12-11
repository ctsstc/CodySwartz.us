# The rider's run

`rider-run.ts` turns the hero's snowboarder into one rider that travels the whole page as it scrolls. It shrinks off the hero, rides down the left edge past Work, cuts across to the Journey trail and follows its curves, swings out past Community, comes round the outer pine and curls up to the lodge door.

## It is an enhancement

Without the script, or when the visitor prefers reduced motion, nothing changes: the hero keeps its avatar and the Journey keeps its own small rider, which sticks to the middle of the screen while the trail scrolls by.

When the run starts, the script sets `data-rider-run` on `<html>`. Two style rules key off that attribute: the Journey rider becomes `position: fixed`, and the hero avatar goes to `opacity: 0` so it keeps its place in the layout and in the accessibility tree. The first frame puts the rider exactly over the avatar, at the avatar's size, so the swap is invisible.

## The route

The route is a list of legs in document coordinates. Each leg covers a stretch of the page from top to bottom and answers one question: at this height, where is the rider and how wide is it?

| Leg                    | From                                                  | To                               |
| ---------------------- | ----------------------------------------------------- | -------------------------------- |
| Drop in                | the avatar                                            | the left lane                    |
| Work lane              | under the hero                                        | the last Work card               |
| Cut to the trail       | the lane                                              | the first year marker            |
| Trail                  | one leg per trail segment, on the segment's own curve |                                  |
| Cut to the valley lane | the end of the trail                                  | the lane on the lodge's side     |
| Valley lane            | the top of Community                                  | the top of the lodge             |
| Stem                   | the lane                                              | beside the outer pine            |
| Finish                 | round the turn below the pine                         | the nearest stop beside the door |

Everything is measured from the page, so the route follows the layout at any width. Where the gutter is wide the rider carves S-turns in it. Where the gutter is narrower than the rider, as on a phone, the lanes run behind the cards, so the rider fades out for those stretches. It shows where there is open snow: leaving the hero, along the Journey trail, and from the top of the lodge to the door.

Scrolling decides how far down the route the rider is, as far as the end of the stem. It sits at mid-screen for most of the page, and eases from the avatar's spot at the top and to the stem's end at the bottom.

## The finish

The last leg is a J: down past the outer pine, round a turn on the snow below it, and up to the stop beside the door. It runs on the clock, not the scroll, and takes about a second. It starts once the page has scrolled far enough for the whole J to be in view, which is a few pixels short of the bottom. A J tied to the scroll would have only those few pixels to play in and would flash past.

Scrolling back up once the rider is most of the way round the J sends it off with a backflip: it hops off the snow, turns once and cuts straight back to where the scroll wants it, in under a second. The flip plays out even if the page is scrolled down again, and then the J starts over. Leaving earlier than that just plays the J in reverse, faster.

## What the script reads from the page

Elements are found by `data-rider` attributes. The names live in `src/data/rider-hooks.ts`, which the components and the script both import. The trail's curve comes from `src/data/trail.ts`, the same data the trail sprite is drawn from. The two stops beside the lodge door, and the two turns below the outer pines, are invisible marks inside the lodge drawing.

## Layers

The rider lives inside the Journey trail map, so it rides over the trail line and behind the year markers. `src/styles/_layers.scss` names the page's layers: text and cards sit above the rider's layer and the lodge sits below it, so the rider passes behind text and stops in front of the lodge.

## Checks worth repeating after a change

- At the top of the page the rider must match the still avatar pixel for pixel.
- Scrolling the whole page must cause no layout shift. The rider moves by `transform` only.
- Resizing mid-run must give the same position as a fresh load at that size.
- The finish must stay on screen, keep clear of the footer text and end on the stop, at phone and desktop widths.
- On a phone the rider must be fully visible on the trail and at the lodge, and fully hidden behind the Work cards and the Community board.
