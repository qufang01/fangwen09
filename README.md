# Rainy Side Records — The Whole Poster

Entry for the make.fun bounty "The Whole Poster: Shop Window Stories".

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
