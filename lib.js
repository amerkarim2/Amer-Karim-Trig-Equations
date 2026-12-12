// Amer Karim Trig Equations - every solution of sin, cos or tan equal to a value, and the general solution (no DOM)
(function (root) {
  'use strict';

  var FUNCTIONS = ['sin', 'cos', 'tan'];

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e9) / 1e9; }
  function fn(v) {
    var f = String(v === undefined || v === null ? '' : v).trim().toLowerCase();
    if (FUNCTIONS.indexOf(f) < 0) throw new Error('الدالة لازم تكون sin أو cos أو tan');
    return f;
  }
  function inRange(value, name) {
    var v = real(value, name);
    if (v < -1 || v > 1) throw new Error('قيمة sin أو cos لازم تكون بين -1 و 1، والقيمة دي ' + v);
    return v;
  }

  // The acute angle that has this value, before the sign and the quadrant are dealt with.
  function referenceAngle(f, value) {
    var v = real(value, 'القيمة');
    var a = f === 'tan' ? Math.atan(v) : Math.asin(Math.abs(v));
    return tidy(Math.abs(a) * 180 / Math.PI);
  }

  // All the solutions in one turn, from 0 up to but not including 360 degrees.
  function inOneTurn(f, value) {
    var name = fn(f);
    var v = name === 'tan' ? real(value, 'القيمة') : inRange(value, 'القيمة');
    var out = [];
    if (name === 'sin') {
      var a = tidy(Math.asin(v) * 180 / Math.PI);
      out.push(tidy((a + 360) % 360));
      if (Math.abs(v) !== 1) out.push(tidy((180 - a + 360) % 360));
    } else if (name === 'cos') {
      var b = tidy(Math.acos(v) * 180 / Math.PI);
      out.push(b);
      if (Math.abs(v) !== 1) out.push(tidy(360 - b));
    } else {
      var t = tidy(Math.atan(v) * 180 / Math.PI);
      out.push(tidy((t + 360) % 360));
      out.push(tidy((t + 180 + 360) % 360));
    }
    out = out.filter(function (x, i) { return out.indexOf(x) === i; });
    out.sort(function (p, q) { return p - q; });
    return out;
  }

  // Every solution between two angles, so a question asking for 0 to 720 gets all four answers.
  function solutionsIn(f, value, fromDeg, toDeg) {
    var name = fn(f);
    var from = real(fromDeg === undefined ? 0 : fromDeg, 'بداية المدى');
    var to = real(toDeg === undefined ? 360 : toDeg, 'نهاية المدى');
    if (to <= from) throw new Error('نهاية المدى لازم تكون أكبر من بدايته');
    var base = inOneTurn(name, value);
    var out = [];
    var turnStart = Math.floor(from / 360) * 360;
    for (var turn = turnStart; turn <= to + 360; turn += 360) {
      for (var i = 0; i < base.length; i++) {
        var x = tidy(base[i] + turn);
        if (x >= from && x <= to) out.push(x);
      }
    }
    out = out.filter(function (x, i) { return out.indexOf(x) === i; });
    out.sort(function (p, q) { return p - q; });
    if (out.length === 0) throw new Error('مفيش حل في المدى ده');
    return out;
  }

  // The general solution, written the way the book writes it.
  function generalSolution(f, value) {
    var name = fn(f);
    var base = inOneTurn(name, value);
    if (name === 'tan') {
      return 'x = ' + base[0] + '° + 180° k';
    }
    if (base.length === 1) {
      return 'x = ' + base[0] + '° + 360° k';
    }
    return 'x = ' + base[0] + '° + 360° k أو x = ' + base[1] + '° + 360° k';
  }

  // Which quadrant each solution sits in, for the page to show beside the answer.
  function quadrant(angleDeg) {
    var a = ((real(angleDeg, 'الزاوية') % 360) + 360) % 360;
    if (a === 0 || a === 90 || a === 180 || a === 270) return 'على المحور';
    if (a < 90) return 'الأول';
    if (a < 180) return 'التاني';
    if (a < 270) return 'التالت';
    return 'الرابع';
  }

  var api = {
    FUNCTIONS: FUNCTIONS,
    referenceAngle: referenceAngle,
    inOneTurn: inOneTurn,
    solutionsIn: solutionsIn,
    generalSolution: generalSolution,
    quadrant: quadrant
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TrigEquations = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);