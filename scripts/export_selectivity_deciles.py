"""
Export deciles for the Illustrative Benchmark Dataset (v1 Prototype).
SNBP/SNBT deciles cover PTN rows only; PTS rows are exported separately under
mandiri_pts_illustrative because private universities do not join SNBP/SNBT.
Figures are illustrative, not official SNPMB statistics.
"""

import argparse
import json
import math
import os
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "data")
INPUT_FILE = os.path.join(DATA_DIR, "ptn_keketatan.json")
OUTPUT_FILE = os.path.join(DATA_DIR, "selectivity_deciles.json")


def calculate_percentile(sorted_data, percentile):
    """Calculate the percentile value using linear interpolation."""
    if not sorted_data:
        return 0.0
    n = len(sorted_data)
    if n == 1:
        return sorted_data[0]
    rank = (percentile / 100.0) * (n - 1)
    k = math.floor(rank)
    d = rank - k
    if k + 1 < n:
        return round(sorted_data[k] + d * (sorted_data[k + 1] - sorted_data[k]), 4)
    return round(float(sorted_data[k]), 4)


def compute_distribution_metrics(values):
    """Compute comprehensive distribution metrics including deciles and quartiles."""
    if not values:
        return {}
    s = sorted(values)
    n = len(s)
    mean_val = round(sum(s) / n, 4)

    deciles = {}
    for p in range(10, 100, 10):
        deciles[f"D{p // 10}"] = calculate_percentile(s, p)

    q1 = calculate_percentile(s, 25)
    median = calculate_percentile(s, 50)
    q3 = calculate_percentile(s, 75)
    iqr = round(q3 - q1, 4)

    return {
        "sample_size": n,
        "min": round(min(s), 4),
        "max": round(max(s), 4),
        "mean": mean_val,
        "median": median,
        "q1": q1,
        "q3": q3,
        "iqr": iqr,
        "deciles": deciles,
    }


def analyze_selectivity(dataset):
    """Analyze SNBP and SNBT selectivity across overall and rumpun partitions."""
    def collect(track, tipe):
        sel = [i for i in dataset if i.get("ptn_tipe") == tipe and i.get(track)]
        vals = lambda rows: [float(r[track]["keketatan_persen"]) for r in rows]
        return {
            "overall": compute_distribution_metrics(vals(sel)),
            "saintek": compute_distribution_metrics(vals([r for r in sel if r.get("rumpun") == "Saintek"])),
            "soshum": compute_distribution_metrics(vals([r for r in sel if r.get("rumpun") == "Soshum"])),
        }

    ptn_count = sum(1 for r in dataset if r.get("ptn_tipe") == "PTN" and r.get("snbt"))
    pts_count = sum(1 for r in dataset if r.get("ptn_tipe") == "PTS" and r.get("mandiri"))

    return {
        "metadata": {
            "source": "ptn_keketatan.json (Illustrative Benchmark Dataset v1 Prototype - not official)",
            "note": f"SNBP/SNBT deciles cover PTN rows only ({ptn_count}). PTS rows appear only under mandiri_pts_illustrative ({pts_count}); private universities do not participate in SNBP/SNBT.",
            "total_study_programs": len(dataset),
        },
        "snbp": collect("snbp", "PTN"),
        "snbt": collect("snbt", "PTN"),
        "mandiri_pts_illustrative": collect("mandiri", "PTS"),
    }


def main():
    parser = argparse.ArgumentParser(
        description="Compute national selectivity distribution deciles for Indonesian higher education."
    )
    parser.add_argument(
        "--input",
        default=INPUT_FILE,
        help="Path to input ptn_keketatan.json file",
    )
    parser.add_argument(
        "--output",
        default=OUTPUT_FILE,
        help="Path to output selectivity_deciles.json file",
    )
    parser.add_argument(
        "--print-summary",
        action="store_true",
        help="Print text summary to console",
    )

    args = parser.parse_args()

    if not os.path.exists(args.input):
        print(f"Error: Input file not found at {args.input}", file=sys.stderr)
        sys.exit(1)

    with open(args.input, "r", encoding="utf-8") as f:
        dataset = json.load(f)

    result = analyze_selectivity(dataset)

    with open(args.output, "w", encoding="utf-8", newline="\n") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(f"Selectivity deciles successfully exported to: {args.output}")

    if args.print_summary:
        snbp = result["snbp"]["overall"]
        snbt = result["snbt"]["overall"]
        print("-" * 60)
        print("ILLUSTRATIVE SELECTIVITY SUMMARY (PTN SNBP/SNBT ONLY)")
        print("-" * 60)
        print(f"Total Programs Analyzed: {result['metadata']['total_study_programs']}")
        print(f"SNBP Selectivity: Median={snbp['median']}%, Q1={snbp['q1']}%, Q3={snbp['q3']}%")
        print(f"SNBT Selectivity: Median={snbt['median']}%, Q1={snbt['q1']}%, Q3={snbt['q3']}%")
        print("SNBP Decile Thresholds:")
        for k, v in snbp["deciles"].items():
            print(f"  {k}: {v}%")
        print("SNBT Decile Thresholds:")
        for k, v in snbt["deciles"].items():
            print(f"  {k}: {v}%")
        print("-" * 60)


if __name__ == "__main__":
    main()
