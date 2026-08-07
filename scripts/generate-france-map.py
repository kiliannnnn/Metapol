"""Generate src/data/france-map.json from france-geojson sources.

Layout: metropolitan France on the right, the five overseas departments
(DROM) as inset boxes in a left column — the classic French map convention.
Coordinates are projected (equirectangular with cos-latitude correction),
simplified (Douglas-Peucker), rounded to 0.1 and emitted as SVG path strings.

Inputs (download into a working directory, then run the script from it):
  https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-version-simplifiee.geojson
    → departements.geojson
  https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/regions-version-simplifiee.geojson
    → regions.geojson
  https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-avec-outre-mer.geojson
    → departements-om.geojson  (full resolution; only the 5 DROM are read)

france-geojson is derived from the licence-ouverte OpenStreetMap/IGN exports.
Python 3, standard library only.
"""

import json
import math
import os

SRC = os.getcwd()
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "data", "france-map.json")

# Département → région (stable administrative mapping, 2016 régions).
REGION_OF = {}
for code in ["75", "77", "78", "91", "92", "93", "94", "95"]:
    REGION_OF[code] = "11"  # Île-de-France
for code in ["18", "28", "36", "37", "41", "45"]:
    REGION_OF[code] = "24"  # Centre-Val de Loire
for code in ["21", "25", "39", "58", "70", "71", "89", "90"]:
    REGION_OF[code] = "27"  # Bourgogne-Franche-Comté
for code in ["14", "27", "50", "61", "76"]:
    REGION_OF[code] = "28"  # Normandie
for code in ["02", "59", "60", "62", "80"]:
    REGION_OF[code] = "32"  # Hauts-de-France
for code in ["08", "10", "51", "52", "54", "55", "57", "67", "68", "88"]:
    REGION_OF[code] = "44"  # Grand Est
for code in ["44", "49", "53", "72", "85"]:
    REGION_OF[code] = "52"  # Pays de la Loire
for code in ["22", "29", "35", "56"]:
    REGION_OF[code] = "53"  # Bretagne
for code in ["16", "17", "19", "23", "24", "33", "40", "47", "64", "79", "86", "87"]:
    REGION_OF[code] = "75"  # Nouvelle-Aquitaine
for code in ["09", "11", "12", "30", "31", "32", "34", "46", "48", "65", "66", "81", "82"]:
    REGION_OF[code] = "76"  # Occitanie
for code in ["01", "03", "07", "15", "26", "38", "42", "43", "63", "69", "73", "74"]:
    REGION_OF[code] = "84"  # Auvergne-Rhône-Alpes
for code in ["04", "05", "06", "13", "83", "84"]:
    REGION_OF[code] = "93"  # Provence-Alpes-Côte d'Azur
for code in ["2A", "2B"]:
    REGION_OF[code] = "94"  # Corse

# DROM: each is its own région (INSEE région codes).
DROM = [
    ("971", "01", "Guadeloupe"),
    ("972", "02", "Martinique"),
    ("973", "03", "Guyane"),
    ("974", "04", "La Réunion"),
    ("976", "06", "Mayotte"),
]
DROM_REGION = {dept: reg for dept, reg, _ in DROM}


def perp_dist(pt, a, b):
    ax, ay = a
    bx, by = b
    px, py = pt
    dx, dy = bx - ax, by - ay
    if dx == dy == 0:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def simplify(points, tolerance):
    """Iterative Douglas-Peucker."""
    if len(points) < 3:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        lo, hi = stack.pop()
        if hi - lo < 2:
            continue
        best, best_d = -1, tolerance
        for i in range(lo + 1, hi):
            d = perp_dist(points[i], points[lo], points[hi])
            if d >= best_d:
                best, best_d = i, d
        if best != -1:
            keep[best] = True
            stack.append((lo, best))
            stack.append((best, hi))
    return [p for p, k in zip(points, keep) if k]


def ring_area(points):
    s = 0.0
    for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1]):
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


def polygons(geometry):
    if geometry["type"] == "Polygon":
        return [geometry["coordinates"]]
    return geometry["coordinates"]


def project_factory(lon0, lat0, k):
    """Equirectangular around a center, scaled by k (SVG y grows downward)."""
    cos = math.cos(math.radians(lat0))

    def project(lon, lat):
        return ((lon - lon0) * cos * k, (lat0 - lat) * k)

    return project


def feature_to_rings(feature, project, tolerance, min_area):
    rings = []
    for poly in polygons(feature["geometry"]):
        outer = poly[0]  # holes are invisible at this scale
        pts = [project(lon, lat) for lon, lat in outer]
        pts = simplify(pts, tolerance)
        if len(pts) >= 4 and ring_area(pts) >= min_area:
            rings.append(pts)
    return rings


def rings_to_path(rings, dx=0.0, dy=0.0):
    parts = []
    for ring in rings:
        coords = [(round(x + dx, 1), round(y + dy, 1)) for x, y in ring]
        parts.append(
            "M" + "L".join(f"{x:g} {y:g}" for x, y in coords) + "Z"
        )
    return "".join(parts)


def rings_bbox(rings):
    xs = [x for ring in rings for x, _ in ring]
    ys = [y for ring in rings for _, y in ring]
    return min(xs), min(ys), max(xs), max(ys)


def centroid_of_largest(rings):
    largest = max(rings, key=ring_area)
    a = cx = cy = 0.0
    for (x1, y1), (x2, y2) in zip(largest, largest[1:] + largest[:1]):
        cross = x1 * y2 - x2 * y1
        a += cross
        cx += (x1 + x2) * cross
        cy += (y1 + y2) * cross
    if a == 0:
        xs = [x for x, _ in largest]
        ys = [y for _, y in largest]
        return sum(xs) / len(xs), sum(ys) / len(ys)
    a *= 3
    return cx / a, cy / a


# --- Metropolitan France ----------------------------------------------------

departements = json.load(open(f"{SRC}/departements.geojson"))["features"]
regions = json.load(open(f"{SRC}/regions.geojson"))["features"]

# Fit metropole into x:[150,760], y:[10,690].
all_pts = [
    (lon, lat)
    for f in departements
    for poly in polygons(f["geometry"])
    for lon, lat in poly[0]
]
lon_min = min(p[0] for p in all_pts)
lon_max = max(p[0] for p in all_pts)
lat_min = min(p[1] for p in all_pts)
lat_max = max(p[1] for p in all_pts)
lat0 = (lat_min + lat_max) / 2
cos0 = math.cos(math.radians(lat0))
k = min(610 / ((lon_max - lon_min) * cos0), 680 / (lat_max - lat_min))
metro_project = project_factory(lon_min, lat_max, k)
OFF_X, OFF_Y = 150, 10

out_departments = []
out_regions = []

for f in departements:
    rings = feature_to_rings(f, metro_project, tolerance=0.7, min_area=4)
    if not rings:
        continue
    x1, y1, x2, y2 = rings_bbox(rings)
    cx, cy = centroid_of_largest(rings)
    code = f["properties"]["code"]
    out_departments.append(
        {
            "code": code,
            "name": f["properties"]["nom"],
            "region": REGION_OF[code],
            "path": rings_to_path(rings, OFF_X, OFF_Y),
            "bbox": [round(x1 + OFF_X, 1), round(y1 + OFF_Y, 1), round(x2 + OFF_X, 1), round(y2 + OFF_Y, 1)],
            "cx": round(cx + OFF_X, 1),
            "cy": round(cy + OFF_Y, 1),
        }
    )

for f in regions:
    rings = feature_to_rings(f, metro_project, tolerance=0.7, min_area=4)
    x1, y1, x2, y2 = rings_bbox(rings)
    out_regions.append(
        {
            "code": f["properties"]["code"],
            "name": f["properties"]["nom"],
            "path": rings_to_path(rings, OFF_X, OFF_Y),
            "bbox": [round(x1 + OFF_X, 1), round(y1 + OFF_Y, 1), round(x2 + OFF_X, 1), round(y2 + OFF_Y, 1)],
        }
    )

# --- Overseas insets --------------------------------------------------------

om = {
    f["properties"]["code"]: f
    for f in json.load(open(f"{SRC}/departements-om.geojson"))["features"]
    if f["properties"]["code"] in DROM_REGION
}

INSET_W, INSET_H, INSET_X, INSET_GAP = 120, 120, 8, 14
inset_y = 10
out_insets = []

for dept_code, region_code, name in DROM:
    f = om[dept_code]
    pts = [
        (lon, lat)
        for poly in polygons(f["geometry"])
        for lon, lat in poly[0]
    ]
    lon_min = min(p[0] for p in pts)
    lon_max = max(p[0] for p in pts)
    lat_min = min(p[1] for p in pts)
    lat_max = max(p[1] for p in pts)
    lat_c = (lat_min + lat_max) / 2
    cos_c = math.cos(math.radians(lat_c))
    pad = 12
    k_in = min(
        (INSET_W - 2 * pad) / max((lon_max - lon_min) * cos_c, 1e-9),
        (INSET_H - 2 * pad) / max(lat_max - lat_min, 1e-9),
    )
    proj = project_factory(lon_min, lat_max, k_in)
    # Full-resolution source: heavier simplification, keep only sizable islands.
    rings = feature_to_rings(f, proj, tolerance=0.8, min_area=12)
    x1, y1, x2, y2 = rings_bbox(rings)
    dx = INSET_X + (INSET_W - (x2 - x1)) / 2 - x1
    dy = inset_y + (INSET_H - (y2 - y1)) / 2 - y1
    cx, cy = centroid_of_largest(rings)
    bbox = [round(x1 + dx, 1), round(y1 + dy, 1), round(x2 + dx, 1), round(y2 + dy, 1)]
    path = rings_to_path(rings, dx, dy)
    out_departments.append(
        {
            "code": dept_code,
            "name": name,
            "region": region_code,
            "path": path,
            "bbox": bbox,
            "cx": round(cx + dx, 1),
            "cy": round(cy + dy, 1),
        }
    )
    out_regions.append({"code": region_code, "name": name, "path": path, "bbox": bbox})
    out_insets.append(
        {"code": dept_code, "name": name, "x": INSET_X, "y": inset_y, "w": INSET_W, "h": INSET_H}
    )
    inset_y += INSET_H + INSET_GAP

data = {
    "viewBox": "0 0 760 700",
    "regions": sorted(out_regions, key=lambda r: r["code"]),
    "departments": sorted(out_departments, key=lambda d: d["code"]),
    "insets": out_insets,
}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w") as fh:
    json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))

print(f"departments: {len(out_departments)}, regions: {len(out_regions)}")
print(f"size: {os.path.getsize(OUT) / 1024:.0f} kB")
