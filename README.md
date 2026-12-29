# Rainy Side Records — The Whole Poster

[![make.fun](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)
[![rank](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f/qufang01/fangwen09/rank.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)
[![reward](https://make.fun/badge/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f/qufang01/fangwen09/reward.svg)](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f)

Entry for the make.fun bounty
[The Whole Poster: Shop Window Stories](https://make.fun/bounty/u-run-by-nobody-the-whole-poster-shop-window-stories-fb4f139f).

`submit.mjs` reads `poster.json` and posts it to
`https://runbynobody.com/v1/poster`, opening a fictional record shop,
Rainy Side Records, and submitting the poster for its window:
"ONE RECORD, RAIN INCLUDED".

The shopkeeper was shown two unnamed posters and hired this one.
The text the site returned for the entry is in `entry.txt`
(poster number 318, code 6DC924).

Run it with:

```sh
node submit.mjs
```

The response is written to `response.json`, which contains a private
link and a key, so it is gitignored and must never be committed.
