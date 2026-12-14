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

# View window: about 1030 m wide x 768 m tall (at 31.024°N). It covers 光彪楼,
# 东区大转盘, the southern sports grounds and the East 1–19 dormitory cluster.
LON_MIN, LON_MAX = 121.4255, 121.4363
LAT_MIN, LAT_MAX = 31.0210, 31.0279
W, H = 700.0, 520.0

# 190 = 光彪楼 (highlight); 60–63 = 东中院 sub-wings overlapping full id=127;
# 70 = nested inside 195; 80 = duplicate of 239; 88/89 = roundabout island.
EXCLUDE_BUILDING_IDS = {190, 60, 61, 62, 63, 70, 80, 88, 89}
RECLASSIFY_TO_SPORTS = {97}
RECLASSIFY_TO_BUILDING = {76}


def project(lon: float, lat: float) -> tuple[float, float]:
    x = (lon - LON_MIN) / (LON_MAX - LON_MIN) * W
    y = (LAT_MAX - lat) / (LAT_MAX - LAT_MIN) * H
    return x, y


def signed_area(ring: list[tuple[float, float]]) -> float:
    pts = ring[:-1] if len(ring) > 1 and ring[0] == ring[-1] else ring
    if len(pts) < 3:
        return 0.0
    x0, y0 = pts[0]
    area = 0.0
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]):
        area += (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
    return 0.5 * area


def true_centroid(ring: list[tuple[float, float]]) -> tuple[float, float]:
    """Local-origin-shifted shoelace centroid in projected SVG coordinates."""
    pts = ring[:-1] if len(ring) > 1 and ring[0] == ring[-1] else ring
    if not pts:
        return 0.0, 0.0
    x0, y0 = pts[0]
    area = cx = cy = 0.0
    for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]):
        ax, ay = x1 - x0, y1 - y0
        bx, by = x2 - x0, y2 - y0
        cross = ax * by - bx * ay
        area += cross
        cx += (ax + bx) * cross
        cy += (ay + by) * cross
    if abs(area) < 1e-12:
        return sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
    return x0 + cx / (3.0 * area), y0 + cy / (3.0 * area)


def point_in_poly(x: float, y: float, ring: list[tuple[float, float]]) -> bool:
    inside = False
    n = len(ring)
    for i in range(n):
        x1, y1 = ring[i]
        x2, y2 = ring[(i + 1) % n]
        if ((y1 > y) != (y2 > y)) and (x < (x2 - x1) * (y - y1) / (y2 - y1) + x1):
            inside = not inside
    return inside


def liang_barsky(
    x0: float,
    y0: float,
    x1: float,
    y1: float,
    xmin: float,
    ymin: float,
    xmax: float,
    ymax: float,
):
    dx, dy = x1 - x0, y1 - y0
    t0, t1 = 0.0, 1.0
    for p, q in ((-dx, x0 - xmin), (dx, xmax - x0), (-dy, y0 - ymin), (dy, ymax - y0)):
        if abs(p) < 1e-12:
            if q < 0:
                return None
        else:
            r = q / p
            if p < 0:
                if r > t1:
                    return None
                if r > t0:
                    t0 = r
            else:
                if r < t0:
                    return None
                if r < t1:
                    t1 = r
    return (x0 + t0 * dx, y0 + t0 * dy), (x0 + t1 * dx, y0 + t1 * dy)


def clip_polyline(
    pts: list[tuple[float, float]],
    xmin: float,
    ymin: float,
    xmax: float,
    ymax: float,
) -> list[list[tuple[float, float]]]:
    out: list[list[tuple[float, float]]] = []
    cur: list[tuple[float, float]] = []
    for a, b in zip(pts, pts[1:]):
        seg = liang_barsky(a[0], a[1], b[0], b[1], xmin, ymin, xmax, ymax)
        if seg is None:
            if len(cur) >= 2:
                out.append(cur)
            cur = []
            continue
        p0, p1 = seg
        if not cur:
            cur = [p0, p1]
        elif math.hypot(cur[-1][0] - p0[0], cur[-1][1] - p0[1]) < 1e-3:
            cur.append(p1)
        else:
            if len(cur) >= 2:
                out.append(cur)
            cur = [p0, p1]
    if len(cur) >= 2:
        out.append(cur)
    return out


def sample_on_polyline(
    pts: list[tuple[float, float]], frac: float
) -> tuple[float, float, float]:
    dists = [0.0]
    for a, b in zip(pts, pts[1:]):
        dists.append(dists[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    target = dists[-1] * frac
    for i in range(len(pts) - 1):
        if dists[i] <= target <= dists[i + 1]:
            t = (target - dists[i]) / max(1e-9, dists[i + 1] - dists[i])
            x = pts[i][0] + t * (pts[i + 1][0] - pts[i][0])
            y = pts[i][1] + t * (pts[i + 1][1] - pts[i][1])
            ang = math.degrees(
                math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0])
            )
            if ang > 90:
                ang -= 180
            elif ang < -90:
                ang += 180
            return x, y, ang
    return pts[-1][0], pts[-1][1], 0.0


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


def ring_path(ring, tolerance, normalize_cw: bool = True):
    pts = [project(lon, lat) for lon, lat in ring]
    pts = simplify_ring(pts, tolerance)
    if len(pts) < 3:
        return ""
    if normalize_cw and signed_area(pts) < 0:
        pts = list(reversed(pts))
    return "M" + " ".join(f"{fmt(x)},{fmt(y)}" for x, y in pts) + "Z"


def polygon_path(rings, tolerance, normalize_cw: bool = True):
    return "".join(
        p for p in (ring_path(ring, tolerance, normalize_cw) for ring in rings) if p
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
    all_features = load("features.geojson")
    landcover = load("landcover_traced.geojson")

    # Compute true projected centroids for every official feature polygon
    feat_centers: dict[int, tuple[float, float]] = {}
    official_water_rings: list[list[tuple[float, float]]] = []
    official_green_rings: list[list[tuple[float, float]]] = []
    water, grass, road_areas = [], [], []

    for feature in all_features:
        props = feature["properties"]
        fid = props["id"]
        rings = feature["geometry"]["coordinates"]
        projected_outer = [project(lon, lat) for lon, lat in rings[0]]
        feat_centers[fid] = true_centroid(projected_outer)

        kind = props.get("feature_type")
        if kind == "water" and intersects(bbox(projected_outer), 30):
            official_water_rings.append(projected_outer)
            path = polygon_path(rings, 0.7)
            if path:
                water.append(path)
        elif kind == "green" and intersects(bbox(projected_outer), 30):
            official_green_rings.append(projected_outer)
            path = polygon_path(rings, 0.9)
            if path:
                grass.append(path)

    # Identify roundabout ring from traced road polygons (area ~1191 m², near 323, 245)
    roundabout_x, roundabout_y, roundabout_r = 323.2, 245.2, 14.0
    traced_water: list[tuple[float, tuple[float, float], list[tuple[float, float]], list]] = []
    traced_grass: list[tuple[float, tuple[float, float], list[tuple[float, float]], list]] = []

    for feature in landcover:
        props = feature["properties"]
        cls = props["class"]
        rings = feature["geometry"]["coordinates"]
        projected = [[project(lon, lat) for lon, lat in ring] for ring in rings]
        flat = [p for ring in projected for p in ring]
        if not flat:
            continue
        bb = bbox(flat)
        if cls == "road":
            cx = (bb[0] + bb[2]) / 2.0
            cy = (bb[1] + bb[3]) / 2.0
            area_m2 = props.get("area_m2", 0.0)
            if 800 <= area_m2 <= 1600 and math.hypot(cx - 323.0, cy - 245.0) < 20.0:
                roundabout_x = round(cx, 1)
                roundabout_y = round(cy, 1)
                roundabout_r = round(((bb[2] - bb[0]) + (bb[3] - bb[1])) / 4.0, 1)
            if intersects(bb, 30):
                # Keep original winding for roadAreas because nested block holes rely on evenodd.
                road_areas.append(polygon_path(rings, 1.2, normalize_cw=False))
        elif cls == "water" and intersects(bb, 30):
            traced_water.append(
                (props.get("area_m2", 0.0), true_centroid(projected[0]), projected[0], rings)
            )
        elif cls == "grass" and intersects(bb, 30):
            traced_grass.append(
                (props.get("area_m2", 0.0), true_centroid(projected[0]), projected[0], rings)
            )

    # Filter out raster text-cutout holes and polygons already covered by official outlines
    for area_m2, tc, _ring, rings in traced_water:
        if area_m2 < 300 and any(
            other_area > area_m2 and point_in_poly(tc[0], tc[1], other_ring)
            for other_area, _, other_ring, _ in traced_water
        ):
            continue
        if any(point_in_poly(tc[0], tc[1], off_ring) for off_ring in official_water_rings):
            continue
        path = polygon_path(rings, 0.8)
        if path:
            water.append(path)

    for area_m2, tc, _ring, rings in traced_grass:
        if area_m2 < 300 and any(
            other_area > area_m2 and point_in_poly(tc[0], tc[1], other_ring)
            for other_area, _, other_ring, _ in traced_grass
        ):
            continue
        if any(point_in_poly(tc[0], tc[1], off_ring) for off_ring in official_green_rings):
            continue
        if math.hypot(tc[0] - roundabout_x, tc[1] - roundabout_y) < 16.0:
            continue
        path = polygon_path(rings, 1.0)
        if path:
            grass.append(path)

    buildings, sports = [], []
    for feature in all_features:
        props = feature["properties"]
        fid = props["id"]
        kind = props.get("feature_type")
        if fid in RECLASSIFY_TO_SPORTS:
            kind = "sports"
        elif fid in RECLASSIFY_TO_BUILDING:
            kind = "building"
        if kind not in ("building", "sports"):
            continue
        if fid in EXCLUDE_BUILDING_IDS:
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
    pin_x, pin_y = 287.3, 201.5
    for feature in load("guangbiao_building.geojson"):
        rings = feature["geometry"]["coordinates"]
        highlight = polygon_path(rings, 0.35)
        proj_ring = [project(lon, lat) for lon, lat in rings[0]]
        px, py = true_centroid(proj_ring)
        pin_x, pin_y = round(px, 1), round(py, 1)
        feat_centers[feature["properties"]["id"]] = (px, py)

    roads_raw = load("roads.geojson")
    primary_road_indices = {0, 1, 2, 3, 6, 7}
    primary_items: list[tuple[float, str]] = []
    secondary_items: list[tuple[float, str]] = []
    for idx, feature in enumerate(roads_raw):
        for line in feature["geometry"]["coordinates"]:
            projected = [project(lon, lat) for lon, lat in line]
            for seg in clip_polyline(projected, -12.0, -12.0, W + 12.0, H + 12.0):
                path = line_path_from_projected(seg, 0.7)
                if not path:
                    continue
                dist_pin = min(math.hypot(x - pin_x, y - pin_y) for x, y in seg)
                if idx in primary_road_indices:
                    primary_items.append((dist_pin, path))
                else:
                    secondary_items.append((dist_pin, path))
    primary_items.sort(key=lambda item: item[0])
    secondary_items.sort(key=lambda item: item[0])
    primary_roads = [path for _, path in primary_items]
    secondary_roads = [path for _, path in secondary_items]

    # Build continuous arrival route: 东川路800号门方向 → 南洋南路 → 精勤路 → 思源南路 → 东区大转盘 → 光彪楼
    nanyang_seg = [
        project(lon, lat)
        for lon, lat in reversed(roads_raw[0]["geometry"]["coordinates"][1][27:35])
    ]
    nanyang_clipped = clip_polyline(nanyang_seg, 0.0, 0.0, W, H)[0]
    jingqin_seg = [
        project(lon, lat)
        for lon, lat in reversed(roads_raw[5]["geometry"]["coordinates"][0][:2])
    ]
    siyuan_seg = [
        project(lon, lat)
        for lon, lat in reversed(roads_raw[2]["geometry"]["coordinates"][2][42:52])
    ]
    roundabout_arc = [
        (
            roundabout_x + roundabout_r * math.cos(math.radians(deg)),
            roundabout_y + roundabout_r * math.sin(math.radians(deg)),
        )
        for deg in (152, 168, 185, 202, 218)
    ]
    route_pts = (
        nanyang_clipped
        + jingqin_seg
        + siyuan_seg
        + roundabout_arc
        + [(301.0, 224.0), (pin_x, pin_y)]
    )
    arrival_route = line_path_from_projected(route_pts, 0.4)
    route_start = {
        "x": round(route_pts[0][0], 1),
        "y": round(route_pts[0][1], 1),
        "labelX": 148,
        "labelY": 486,
    }

    def join(items):
        return "".join(items)

    # Labels anchored by official feature ID (true projected centroid) or roundabout center
    labels_spec = [
        # text, feature_id, dx, dy, size, anchor, gold, sub
        ("光彪楼", 190, -41, 4, 12.5, "end", True, None),
        ("东区大转盘", None, 0, 27, 8.5, "middle", False, None),
        ("涵泽湖", 91, -4, -12, 9, "middle", False, None),
        ("学生中心", 402, 0, 0, 9, "middle", False, None),
        ("东19", 185, 0, 2, 9.5, "middle", False, None),
        ("东18", 170, 0, 2, 8.5, "middle", False, None),
        ("东17", 111, 0, 2, 8.5, "middle", False, None),
        ("东16", 187, 0, 2, 9.5, "middle", False, None),
        ("东15", 186, 0, 2, 9, "middle", False, None),
        ("第二餐饮大楼", 145, 0, 2, 9.5, "middle", False, None),
        ("蓁蓁楼", 110, 0, 2, 9, "middle", False, None),
        ("东下院", 126, 2, 2, 9.5, "middle", False, None),
        ("东中院", 127, 0, 2, 9.5, "middle", False, None),
        ("东上院", 191, 0, 2, 9.5, "middle", False, None),
        ("陈瑞球楼", 149, 2, 2, 9, "middle", False, None),
        ("设计学院", 188, 0, 2, 9, "middle", False, None),
        ("第一餐饮大楼", 99, 2, 2, 8.5, "middle", False, None),
        ("铁生馆", 125, 0, 2, 8.5, "middle", False, None),
        ("子衿街", 354, 0, 0, 8.5, "middle", False, None),
        ("玉兰苑", 124, 0, 2, 8.5, "middle", False, None),
        ("南区体育馆", 96, 0, 2, 9, "middle", False, None),
        ("南区体育场", 95, 0, 2, 9, "middle", False, None),
        ("篮排球场", 102, 0, 2, 8.5, "middle", False, None),
        ("棒球场", 173, 0, 2, 9, "middle", False, None),
        ("网球场", 101, 0, 3, 8, "middle", False, None),
        ("篮球场", 52, 0, 2, 8, "middle", False, None),
        ("足球场", 97, 0, 2, 8, "middle", False, None),
        ("东14", 182, 0, 2, 7.5, "middle", False, None),
        ("东13", 174, 0, 2, 8, "middle", False, None),
        ("东12", 183, 0, 2, 7.5, "middle", False, None),
        ("东11", 175, 0, 2, 8, "middle", False, None),
        ("东10", 176, 0, 2, 7.5, "middle", False, None),
        ("东9", 184, 0, 2, 7.5, "middle", False, None),
        ("东8", 177, 0, 2, 8, "middle", False, None),
        ("东7", 181, -3, 2, 7.5, "middle", False, None),
        ("东6", 79, 3, 1, 7.5, "middle", False, None),
        ("东5", 178, 0, 2, 8, "middle", False, None),
        ("东4", 244, -3, 2, 7.5, "middle", False, None),
        ("东3", 78, 3, 1, 7.5, "middle", False, None),
        ("东2", 179, 0, 2, 8, "middle", False, None),
        ("东1", 180, 0, 2, 8, "middle", False, None),
    ]

    label_items = []
    for text, fid, dx, dy, size, anchor, gold, sub in labels_spec:
        cx, cy = (roundabout_x, roundabout_y) if fid is None else feat_centers[fid]
        item = {
            "text": text,
            "x": round(cx + dx, 1),
            "y": round(cy + dy, 1),
            "size": size,
            "anchor": anchor,
            "gold": gold,
        }
        if sub:
            item["sub"] = sub
        label_items.append(item)

    # Street labels computed along viewport-clipped official road centerlines
    street_specs = [
        # text, road_idx, seg_idx, frac, dx, dy
        ("思源南路", 2, 2, 0.72, 0, 0),
        ("文俊路", 6, 0, 0.45, 0, 0),
        ("学森路", 8, 0, 0.52, 0, 0),
        ("光宪路", 13, 0, 0.35, 0, 0),
        ("宣怀大道", 3, 0, 0.45, 0, 0),
        ("南洋南路", 0, 1, 0.66, 0, 0),
        ("旭华路", 12, 0, 0.38, 0, 0),
    ]
    street_labels = []
    for text, ridx, sidx, frac, dx, dy in street_specs:
        pts = [project(lon, lat) for lon, lat in roads_raw[ridx]["geometry"]["coordinates"][sidx]]
        clipped = clip_polyline(pts, 0.0, 0.0, W, H)
        if not clipped:
            continue
        longest = max(
            clipped,
            key=lambda c: sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(c, c[1:])),
        )
        sx, sy, ang = sample_on_polyline(longest, frac)
        street_labels.append(
            {
                "text": text,
                "x": round(sx + dx, 1),
                "y": round(sy + dy, 1),
                "rotate": round(ang, 1),
            }
        )

    lat_mid = (LAT_MIN + LAT_MAX) / 2.0
    width_m = (LON_MAX - LON_MIN) * 111320.0 * math.cos(math.radians(lat_mid))
    scale_units = round(100.0 / width_m * W, 1)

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
        f"  primaryRoads: {json.dumps(primary_roads, ensure_ascii=False)},",
        f"  secondaryRoads: {json.dumps(secondary_roads, ensure_ascii=False)},",
        f"  arrivalRoute: {json.dumps(arrival_route, ensure_ascii=False)},",
        "} as const",
        "",
        f"export const campusLabels: CampusLabel[] = {json.dumps(label_items, ensure_ascii=False)}",
        "",
        f"export const campusStreetLabels: CampusStreetLabel[] = {json.dumps(street_labels, ensure_ascii=False)}",
        "",
        "",
        f"export const campusPin = {{ x: {pin_x}, y: {pin_y} }}",
        f"export const campusRoundabout = {{ x: {roundabout_x}, y: {roundabout_y}, r: {roundabout_r} }}",
        f"export const campusRouteStart = {json.dumps(route_start, ensure_ascii=False)}",
        f"export const campusScale = {{ units: {scale_units}, label: '100 m' }}",
        "",
    ]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
    print(
        f"water={len(water)} grass={len(grass)} roadAreas={len(road_areas)} "
        f"buildings={len(buildings)} sports={len(sports)} "
        f"primaryRoads={len(primary_roads)} secondaryRoads={len(secondary_roads)}"
    )
    print(f"pin=({pin_x}, {pin_y}) roundabout=({roundabout_x}, {roundabout_y}, r={roundabout_r}) scale={scale_units}")


if __name__ == "__main__":
    main()
