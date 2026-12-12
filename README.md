# Amer Karim - Trig Equations

The trigonometric equations part of the Thanawiya maths course as a working page: every solution of
`sin x = k`, `cos x = k` and `tan x = k`, the reference angle each one comes from, the quadrant each
solution sits in, the solutions inside any range, and the general solution written the way the book
writes it.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The solutions in one turn**: both answers for sine and cosine, both for tangent, and the single
  answer at the peaks where the curve only touches (`sin x = 1` is 90 alone, `cos x = -1` is 180 alone),
  always sorted and always between 0 and 360.
- **The reference angle and the quadrant**: the acute angle the answer is built from, and which quadrant
  each solution ends in, including the angles that land on an axis.
- **Any range**: the same equation over 0 to 720 gives four answers rather than two, and a range with no
  solution says so plainly instead of returning an empty list.
- **The general solution**: `x = 45° + 180° k` for a tangent, `x = 90° + 360° k` where there is only one,
  and both branches joined with "or" where there are two.
- Refusals: a value outside -1 to 1 for sine or cosine, a function that is not sine, cosine or tangent, a
  range whose end is not past its start, and a range with nothing in it.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/trig-equations.test.mjs` - the suite.

## License

MIT, Amer Karim.