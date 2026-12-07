"""Rolling-origin backtest of forecasters for the CurveSmash secp256k1-ecdlp frontier.

Usage:  python forecast_backtest.py [frontier_secp256k1.csv]

Every forecaster sees only records at or before the forecast origin and predicts the
record frontier h days later. Forecasts are anchored at the frontier value at the
origin (the frontier is observed, and it can only fall). Origins are daily, starting
14 days after the track's sole Accepted entry (Oct 25 07:02 UTC).

Forecasters
  persistence   no further change
  lin14, lin30  time-weighted OLS slope over the trailing 14 / 30 days
  exp_event     c + a*exp(-k t) fitted to the record events since Oct 25
  exp_time      the same curve fitted to the frontier sampled every 6 hours
  log_time      a + b*ln(1 + t) fitted to the frontier sampled every 6 hours
  bootstrap     sum of h daily changes resampled (3-day blocks) from the trailing
                21 days; point forecast = median, interval = 10th-90th percentile

Scores: mean absolute error and mean signed error (forecast minus actual, in bits;
positive = forecast too high, i.e. progress under-predicted), plus the share of
actual outcomes inside the bootstrap 80% interval and inside the bracket formed by the
log_time and persistence forecasts.
"""
import csv
import math
import sys
from datetime import datetime, timezone

import numpy as np
from scipy.optimize import curve_fit

PATH = sys.argv[1] if len(sys.argv) > 1 else "frontier_secp256k1.csv"
FLOOR = 0.5 * math.log2(2 * (2**256 / 6) * math.log(1 / 0.61)) + math.log2(1 / 1000)  # 1 insn/leaf
T_START = datetime(2026, 10, 25, 7, 2, tzinfo=timezone.utc)

rows = list(csv.DictReader(open(PATH)))
ts = [datetime.fromisoformat(r["timestamp_utc"].replace("Z", "+00:00")) for r in rows]
T = np.array([(t - T_START).total_seconds() / 86400 for t in ts])
Y = np.array([float(r["log2_T"]) for r in rows])
keep = T >= -1e-9
T, Y = T[keep], Y[keep]
T_END = T[-1]


def frontier(t):
    """Record frontier (step function) at time t (days since T_START)."""
    return Y[np.searchsorted(T, np.asarray(t) + 1e-9, side="right") - 1]


def grid(lo, hi, step=0.25):
    return np.arange(lo, hi + 1e-9, step)


def slope(lo, hi):
    g = grid(lo, hi)
    return np.polyfit(g, frontier(g), 1)[0]


def expf(t, c, a, k):
    return c + a * np.exp(-k * t)


def fit_exp(x, y):
    try:
        p, _ = curve_fit(expf, x, y, p0=[y.min() - 0.3, y.max() - y.min() + 0.3, 0.06],
                         bounds=([100, 0, 1e-4], [y.min(), 50, 5]), maxfev=20000)
        return p
    except Exception:
        return None


def boot_paths(o, h, rng, window=21, block=3, n=4000):
    days = np.arange(max(0.0, o - window), o + 1e-9, 1.0)
    d = np.diff(frontier(days))                      # daily changes, all <= 0
    nb = math.ceil(h / block)
    starts = rng.integers(0, len(d) - block + 1, size=(n, nb))
    sums = np.zeros(n)
    for j in range(nb):
        for b in range(block):
            if j * block + b < int(h):
                sums += d[starts[:, j] + b]
    return sums


def forecasts(o, h, rng):
    y0 = float(frontier(o))
    out = {"persistence": y0}
    out["lin14"] = y0 + min(0.0, slope(max(0, o - 14), o)) * h
    out["lin30"] = y0 + min(0.0, slope(max(0, o - 30), o)) * h
    m = T <= o + 1e-9
    p = fit_exp(T[m], Y[m])
    out["exp_event"] = y0 + min(0.0, expf(o + h, *p) - expf(o, *p)) if p is not None else y0
    g = grid(0, o)
    p = fit_exp(g, frontier(g))
    out["exp_time"] = y0 + min(0.0, expf(o + h, *p) - expf(o, *p)) if p is not None else y0
    b, a = np.polyfit(np.log1p(g), frontier(g), 1)
    out["log_time"] = y0 + min(0.0, b * (math.log1p(o + h) - math.log1p(o)))
    s = boot_paths(o, h, rng)
    q10, q50, q90 = np.percentile(s, [10, 50, 90])
    out["bootstrap"] = y0 + q50
    return out, (y0 + q10, y0 + q90)


def backtest(h):
    rng = np.random.default_rng(20261207)
    origins = np.arange(14.0, T_END - h + 1e-9, 1.0)
    err, cover, bracket = {}, [], []
    for o in origins:
        actual = float(frontier(o + h))
        f, (lo, hi) = forecasts(o, h, rng)
        for k, v in f.items():
            err.setdefault(k, []).append(v - actual)
        cover.append(lo - 1e-12 <= actual <= hi + 1e-12)
        bracket.append(f["log_time"] - 1e-12 <= actual <= f["persistence"] + 1e-12)
    return origins, {k: np.array(v) for k, v in err.items()}, np.mean(cover), np.mean(bracket)


if __name__ == "__main__":
    print(f"records since Oct 25 07:02: {len(T)}; last record day {T_END:.2f}; frontier {Y[-1]:.5f}")
    print(f"within-family floor (1 instruction per leaf): {FLOOR:.2f} bits\n")
    for h in (7, 14):
        origins, err, cov, brk = backtest(h)
        print(f"horizon {h} days, {len(origins)} daily origins (overlapping, so far fewer independent tests)")
        print(f"  {'forecaster':12s} {'MAE':>7s} {'mean err':>9s}")
        for k, e in sorted(err.items(), key=lambda kv: np.abs(kv[1]).mean()):
            print(f"  {k:12s} {np.abs(e).mean():7.3f} {e.mean():+9.3f}")
        print(f"  bootstrap 80% interval covered the outcome in {100 * cov:.0f}% of origins")
        print(f"  outcome fell between the log_time and persistence forecasts in {100 * brk:.0f}% of origins\n")

    rng = np.random.default_rng(20261207)
    y0 = float(Y[-1])
    for label, date in (("Dec 31, 2026", datetime(2026, 12, 31, 16, 47, tzinfo=timezone.utc)),
                        ("Jan 31, 2027", datetime(2027, 1, 31, 16, 47, tzinfo=timezone.utc))):
        h = (date - T_START).total_seconds() / 86400 - T_END
        f, _ = forecasts(T_END, h, rng)
        s = boot_paths(T_END, h, rng, n=20000)
        q = y0 + np.percentile(s, [10, 50, 90])
        q = np.maximum(q, FLOOR)
        print(f"forecast for {label} (h = {h:.1f} d, beyond the backtested horizons):")
        print("  " + ", ".join(f"{k} {max(v, FLOOR):.2f}" for k, v in f.items()))
        print(f"  bootstrap 10/50/90%: {q[2]:.2f} / {q[1]:.2f} / {q[0]:.2f}  (lower = more progress)")
