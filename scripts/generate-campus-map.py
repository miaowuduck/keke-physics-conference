#!/usr/bin/env python3
"""Generate compact SVG path data for the venue map from data/guangbiao GeoJSON.

Usage: python scripts/generate-campus-map.py
Output: src/content/campusMapData.ts

The source files under data/guangbiao/ were exported from the SJTU campus map
(map.sjtu.edu.cn). We project lon/lat to a local equirectangular plane and
simplify the geometry so the whole map can be rendered as a handful of SVG
paths instead of shipping GeoJSON to the browser.
"""

from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "guangbiao"
OUT = ROOT / "src" / "content" / "campusMapData.ts"

# View window: about 906 m wide x 672 m tall. It covers 光彪楼, 东区大转盘,
# the southern sports grounds and the East 1–14 dormitory cluster.
LON_MIN, LON_MAX = 121.4255, 121.4363
LAT_MIN, LAT_MAX = 31.0210, 31.0279
W, H = 700.0, 520.0


def project(lon: float, lat: float) -> tuple[float, float]:
    x = (lon - LON_MIN) / (LON_MAX - LON_MIN) * W
    y = (LAT_MAX - lat) / (LAT_MAX - LAT_MIN) * H
    return x, y


def perp_distance(p, a, b):
    ax, ay = a
    bx, by = b
    px, py = p
    dx, dy = bx - ax, by - ay
    if dx == 0 and dy == 0:
        return math.hypot(px - ax, py - ay)
    t = ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)
    t = max(0.0, min(1.0, t))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def simplify(points, tolerance):
    """Douglas-Peucker for an open polyline."""
    if len(points) <= 2:
        return points
    stack = [(0, len(points) - 1)]
    keep = {0, len(points) - 1}
    while stack:
        start, end = stack.pop()
        if end <= start + 1:
            continue
        a, b = points[start], points[end]
        best_i, best_d = -1, tolerance
        for i in range(start + 1, end):
            d = perp_distance(points[i], a, b)
            if d > best_d:
                best_i, best_d = i, d
        if best_i != -1:
            keep.add(best_i)
            stack.append((start, best_i))
            stack.append((best_i, end))
    return [points[i] for i in sorted(keep)]


def simplify_ring(points, tolerance):
    """Douglas-Peucker for a closed ring (first == last)."""
    if len(points) <= 4:
        return points
    ring = points[:-1] if points[0] == points[-1] else points[:]
    first = ring[0]
    far_i = max(
        range(1, len(ring)),
        key=lambda i: (ring[i][0] - first[0]) ** 2 + (ring[i][1] - first[1]) ** 2,
    )
    a = simplify(ring[: far_i + 1], tolerance)
    b = simplify(ring[far_i:] + [first], tolerance)
    return a[:-1] + b


def fmt(v: float) -> str:
    return f"{v:.1f}".rstrip("0").rstrip(".")


def ring_path(ring, tolerance):
    pts = [project(lon, lat) for lon, lat in ring]
    pts = simplify_ring(pts, tolerance)
    if len(pts) < 3:
        return ""
    return "M" + " ".join(f"{fmt(x)},{fmt(y)}" for x, y in pts) + "Z"


def polygon_path(rings, tolerance):
    return "".join(
        p for p in (ring_path(ring, tolerance) for ring in rings) if p
    )


def line_path_from_projected(points, tolerance):
    pts = simplify(points, tolerance)
    if len(pts) < 2:
        return ""
    return "M" + " ".join(f"{fmt(x)},{fmt(y)}" for x, y in pts)


def bbox(points):
    xs = [p[0] for p in points]
    ys = [p[1] for p in points]
    return min(xs), min(ys), max(xs), max(ys)


def intersects(bb, pad=0.0):
    x0, y0, x1, y1 = bb
    return not (x1 < -pad or x0 > W + pad or y1 < -pad or y0 > H + pad)


def load(name):
    with (DATA / name).open(encoding="utf-8") as fh:
        return json.load(fh)["features"]


def main():
    water, grass, road_areas = [], [], []
    for feature in load("landcover_traced.geojson"):
        cls = feature["properties"]["class"]
        rings = feature["geometry"]["coordinates"]
        projected = [[project(lon, lat) for lon, lat in ring] for ring in rings]
        flat = [p for ring in projected for p in ring]
        if not flat or not intersects(bbox(flat), 30):
            continue
        if cls == "water":
            water.append(polygon_path(rings, 0.8))
        elif cls == "grass":
            grass.append(polygon_path(rings, 1.0))
        elif cls == "road":
            road_areas.append(polygon_path(rings, 1.2))

    buildings, sports = [], []
    for feature in load("features.geojson"):
        props = feature["properties"]
        kind = props.get("feature_type")
        if kind not in ("building", "sports"):
            continue
        if props["id"] == 190:
            continue
        if props.get("area_m2", 0) < 35:
            continue
        rings = feature["geometry"]["coordinates"]
        projected = [[project(lon, lat) for lon, lat in ring] for ring in rings]
        flat = [p for ring in projected for p in ring]
        if not flat or not intersects(bbox(flat), 20):
            continue
        path = polygon_path(rings, 0.7)
        if not path:
            continue
        if kind == "sports":
            sports.append(path)
        else:
            buildings.append(path)

    highlight = ""
    for feature in load("guangbiao_building.geojson"):
        highlight = polygon_path(feature["geometry"]["coordinates"], 0.35)

    roads = []
    for feature in load("roads.geojson"):
        for line in feature["geometry"]["coordinates"]:
            projected = [project(lon, lat) for lon, lat in line]
            if not intersects(bbox(projected), 40):
                continue
            clamped = [
                (
                    min(740.0, max(-40.0, x)),
                    min(560.0, max(-40.0, y)),
                )
                for x, y in projected
            ]
            path = line_path_from_projected(clamped, 0.7)
            if path:
                roads.append(path)

    def join(items):
        return "".join(items)

    labels = [
        # text, lon, lat, dx, dy, size, anchor, gold, sub
        ("光彪楼", 121.4299029, 31.0252184, 60, 36, 12.5, "middle", True, None),
        ("东19", 121.4304220, 31.0259483, 0, 0, 10.5, "middle", False, None),
        ("东16", 121.4309172, 31.0251684, 0, 0, 10, "middle", False, None),
        ("东15", 121.4318748, 31.0255066, 0, 0, 10, "middle", False, None),
        ("第二餐饮大楼", 121.4316987, 31.0248827, 0, 0, 9.5, "middle", False, None),
        ("蓁蓁楼", 121.4313047, 31.0241642, 0, 0, 9.5, "middle", False, None),
        ("东下院", 121.4325533, 31.0262826, 0, 0, 9.5, "middle", False, None),
        ("东中院", 121.4329524, 31.0249643, -14, 0, 9.5, "middle", False, None),
        ("学生中心", 121.4290406, 31.0268239, 0, -8, 9, "middle", False, None),
        ("第一餐饮大楼", 121.4272691, 31.0241225, 16, 0, 8.5, "middle", False, None),
        ("铁生馆", 121.4282916, 31.0242352, 0, 0, 9, "middle", False, None),
        ("子衿街", 121.4281153, 31.0249221, 0, 0, 8.5, "middle", False, None),
        ("东二区学生公寓", 121.4312882, 31.0257422, 0, -8, 8.5, "middle", False, None),
        ("玉兰苑", 121.4267190, 31.0254384, 5, 0, 8.5, "start", False, None),
        ("东区大转盘", 121.4302700, 31.0244300, 0, 40, 8.5, "middle", False, None),
        ("南区体育馆", 121.4287917, 31.0235640, 0, 0, 9, "middle", False, None),
        ("南区体育场", 121.4290019, 31.0224555, 0, 0, 9, "middle", False, None),
        ("篮排球场", 121.4305014, 31.0237347, 0, 0, 8.5, "middle", False, None),
        ("棒球场", 121.4309232, 31.0226290, 0, 0, 9, "middle", False, None),
        ("网球场", 121.4281537, 31.0246535, 0, 0, 8.5, "middle", False, None),
        ("足球场", 121.4277361, 31.0263827, 0, 0, 8.5, "middle", False, None),
        ("东14", 121.4324553, 31.0241555, 0, -8, 8, "middle", False, None),
        ("东13", 121.4314314, 31.0236875, 0, 0, 8.5, "middle", False, None),
        ("东11", 121.4318193, 31.0234424, 0, 0, 8.5, "middle", False, None),
        ("东8", 121.4317512, 31.0230747, 0, 0, 8.5, "middle", False, None),
        ("东5", 121.4319515, 31.0227663, 0, 0, 8.5, "middle", False, None),
        ("东12", 121.4326775, 31.0240222, 0, 8, 8, "middle", False, None),
        ("东10", 121.4314326, 31.0233528, 0, 0, 8, "middle", False, None),
        ("东9", 121.4329172, 31.0237236, 0, 0, 8, "middle", False, None),
        ("东7", 121.4325380, 31.0233215, 0, 0, 8, "middle", False, None),
        ("东4", 121.4329910, 31.0230917, 0, 0, 8, "middle", False, None),
        ("东2", 121.4323500, 31.0225450, 0, 0, 8, "middle", False, None),
    ]

    label_items = []
    for text, lon, lat, dx, dy, size, anchor, gold, sub in labels:
        x, y = project(lon, lat)
        item = {
            "text": text,
            "x": round(x + dx, 1),
            "y": round(y + dy, 1),
            "size": size,
            "anchor": anchor,
            "gold": gold,
        }
        if sub:
            item["sub"] = sub
        label_items.append(item)

    street_labels = [
        {"text": "文俊路", "x": 252, "y": 215, "rotate": 90},
        {"text": "学森路", "x": 430, "y": 140, "rotate": 80},
        {"text": "思源东路", "x": 210, "y": 285, "rotate": -10},
        {"text": "光宪路", "x": 100, "y": 220, "rotate": -21},
    ]

    lines = [
        "/* Generated by scripts/generate-campus-map.py from data/guangbiao/. Do not edit by hand. */",
        "",
        "export const campusViewBox = { width: 700, height: 520 }",
        "",
        "export type CampusLabel = {",
        "  text: string",
        "  sub?: string",
        "  x: number",
        "  y: number",
        "  size?: number",
        "  anchor?: 'start' | 'middle' | 'end'",
        "  gold?: boolean",
        "}",
        "",
        "export type CampusStreetLabel = {",
        "  text: string",
        "  x: number",
        "  y: number",
        "  rotate: number",
        "}",
        "",
        "export const campusPaths = {",
        f"  water: {json.dumps(join(water), ensure_ascii=False)},",
        f"  grass: {json.dumps(join(grass), ensure_ascii=False)},",
        f"  roadAreas: {json.dumps(join(road_areas), ensure_ascii=False)},",
        f"  buildings: {json.dumps(join(buildings), ensure_ascii=False)},",
        f"  sports: {json.dumps(join(sports), ensure_ascii=False)},",
        f"  highlight: {json.dumps(highlight, ensure_ascii=False)},",
        f"  roads: {json.dumps(join(roads), ensure_ascii=False)},",
        "} as const",
        "",
        f"export const campusLabels: CampusLabel[] = {json.dumps(label_items, ensure_ascii=False)}",
        "",
        f"export const campusStreetLabels: CampusStreetLabel[] = {json.dumps(street_labels, ensure_ascii=False)}",
        "",
        "",
        "export const campusPin = { x: 285.4, y: 202.1 }",
        "export const campusRoundabout = { x: 309.2, y: 261.5, r: 24 }",
        "export const campusScale = { units: 67.9, label: '100 m' }",
        "",
    ]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
    print(
        f"water={len(water)} grass={len(grass)} roadAreas={len(road_areas)} "
        f"buildings={len(buildings)} sports={len(sports)} roads={len(roads)}"
    )


if __name__ == "__main__":
    main()
