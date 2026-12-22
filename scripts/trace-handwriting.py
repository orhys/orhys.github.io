"""Pick one line of handwriting from a photo, clean it, and trace it to SVG.

Made public/handwriting/hey-im-orhys.svg from line 4 of a phone photo:
    python scripts/trace-handwriting.py photo.jpeg out-dir 4
Needs numpy, scipy, pillow and potracer (pip install numpy scipy pillow potracer).
"""
import sys
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage
import potrace

src, outdir, line_no = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = ImageOps.exif_transpose(Image.open(src)).convert("L")
g = np.asarray(im, dtype=np.float32)
print("photo", im.size)

# Flatten the paper: divide by a heavily blurred copy so shading and vignetting drop out.
bg = ndimage.gaussian_filter(ndimage.maximum_filter(g, size=25), 40)
norm = np.clip(g / np.maximum(bg, 1), 0, 1)
ink = norm < 0.62

# Drop specks (paper texture, dust).
lab, n = ndimage.label(ink)
sizes = ndimage.sum(ink, lab, range(1, n + 1))
keep = np.isin(lab, 1 + np.flatnonzero(sizes >= 40))

# Find text lines from the row profile; a small gap closes so commas and apostrophes stay with their line.
rows = keep.sum(1) > 3
rows = ndimage.binary_closing(rows, iterations=25)
bands = ndimage.find_objects(ndimage.label(rows)[0])
bands = [b[0] for b in bands if b[0].stop - b[0].start > 40]
print("lines", [(b.start, b.stop) for b in bands])
band = bands[line_no - 1]

# Crop that line, with the apostrophe above and the comma below it included.
y0, y1 = max(band.start - 10, 0), min(band.stop + 10, g.shape[0])
crop = keep[y0:y1]
cols = np.flatnonzero(crop.any(0))
x0, x1 = cols[0] - 6, cols[-1] + 7
crop = crop[:, x0:x1]
ys = np.flatnonzero(crop.any(1)); crop = crop[ys[0] - 6: ys[-1] + 7]
# Soften the edge a touch before tracing, so the curves come out smooth, not pixel-stepped.
soft = ndimage.gaussian_filter(crop.astype(np.float32), 1.2) > 0.5
h, w = soft.shape
print("crop", w, h)
Image.fromarray(np.where(soft, 0, 255).astype(np.uint8)).save(f"{outdir}/line{line_no}-mask.png")

plist = potrace.Bitmap(~soft).trace(turdsize=12, turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY, alphamax=1.0, opticurve=True, opttolerance=0.2)
f = lambda p: f"{p.x:.1f} {p.y:.1f}"
d = []
for curve in plist:
    d.append("M" + f(curve.start_point))
    for s in curve.segments:
        d.append(("L" + f(s.c) + " L" + f(s.end_point)) if s.is_corner else ("C" + f(s.c1) + " " + f(s.c2) + " " + f(s.end_point)))
    d.append("Z")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
       f'<path fill="#fff" fill-rule="evenodd" d="{"".join(d)}"/></svg>\n')
open(f"{outdir}/line{line_no}.svg", "w").write(svg)
print("svg bytes", len(svg), "curves", len(plist))
