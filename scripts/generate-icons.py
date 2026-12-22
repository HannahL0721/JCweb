#!/usr/bin/env python3
"""Generate HKJC 3-in-1 App Mode extension PNG icons using Python stdlib only."""

from pathlib import Path
import struct
import zlib

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "icons"
SIZES = [16, 32, 48, 128, 256, 512]


def write_png(path: Path, width: int, height: int, rgba_bytes: bytes) -> None:
    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    raw_rows = bytearray()
    stride = width * 4
    for y in range(height):
        raw_rows.append(0)
        start = y * stride
        raw_rows.extend(rgba_bytes[start : start + stride])

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    idat = zlib.compress(bytes(raw_rows), level=9)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")
    path.write_bytes(png)


def rounded_rect_sdf(px: float, py: float, cx: float, cy: float, hx: float, hy: float, r: float) -> float:
    dx = abs(px - cx) - (hx - r)
    dy = abs(py - cy) - (hy - r)
    outside = (max(dx, 0.0) ** 2 + max(dy, 0.0) ** 2) ** 0.5
    inside = min(max(dx, dy), 0.0)
    return outside + inside - r


def clamp01(v: float) -> float:
    return 0.0 if v < 0.0 else (1.0 if v > 1.0 else v)


def blend(dst, src, alpha: float):
    a = clamp01(alpha)
    inv = 1.0 - a
    return (
        dst[0] * inv + src[0] * a,
        dst[1] * inv + src[1] * a,
        dst[2] * inv + src[2] * a,
        min(255.0, dst[3] + 255.0 * a * (1.0 - dst[3] / 255.0)),
    )


def render_icon(size: int) -> bytes:
    buf = bytearray(size * size * 4)
    aa = 1.25 / size

    # Brand colors matching HKJC 3-in-1 palette
    navy_top = (18, 44, 104)       # #122c68
    navy_bottom = (0, 60, 132)     # #003c84
    gold = (254, 207, 19)          # #fecf13
    emerald = (0, 192, 108)        # #00c06c (Football)
    royal = (59, 130, 246)         # #3b82f6 (Racing highlight)
    crimson = (214, 45, 45)        # #d62d2d (Mark Six)
    white = (255, 255, 255)

    for y in range(size):
        ny = (y + 0.5) / size
        bg_r = navy_top[0] * (1.0 - ny) + navy_bottom[0] * ny
        bg_g = navy_top[1] * (1.0 - ny) + navy_bottom[1] * ny
        bg_b = navy_top[2] * (1.0 - ny) + navy_bottom[2] * ny

        for x in range(size):
            nx = (x + 0.5) / size
            col = (0.0, 0.0, 0.0, 0.0)

            # Outer rounded square badge
            d_badge = rounded_rect_sdf(nx, ny, 0.5, 0.5, 0.46, 0.46, 0.22)
            a_badge = clamp01(0.5 - d_badge / aa)
            if a_badge > 0.0:
                col = (bg_r, bg_g, bg_b, 255.0 * a_badge)

                # Subtle gold accent ring
                d_ring_outer = rounded_rect_sdf(nx, ny, 0.5, 0.5, 0.415, 0.415, 0.185)
                d_ring_inner = rounded_rect_sdf(nx, ny, 0.5, 0.5, 0.39, 0.39, 0.165)
                ring_mask = clamp01(0.5 - d_ring_outer / aa) * clamp01(0.5 + d_ring_inner / aa)
                if ring_mask > 0.0:
                    col = blend(col, gold, ring_mask * 0.92)

                # Stylized 3-in-1 vertical pillars (Football / Racing / Mark Six)
                pillars = [
                    (0.30, 0.54, 0.072, 0.19, 0.045, emerald),
                    (0.50, 0.48, 0.076, 0.25, 0.045, white),
                    (0.70, 0.57, 0.072, 0.16, 0.045, crimson),
                ]
                for cx, cy, hx, hy, rad, pcol in pillars:
                    dp = rounded_rect_sdf(nx, ny, cx, cy, hx, hy, rad)
                    ap = clamp01(0.5 - dp / aa)
                    if ap > 0.0:
                        col = blend(col, pcol, ap)

                # Small gold crown dot above center pillar
                dist_dot = ((nx - 0.50) ** 2 + (ny - 0.195) ** 2) ** 0.5 - 0.048
                a_dot = clamp01(0.5 - dist_dot / aa)
                if a_dot > 0.0:
                    col = blend(col, gold, a_dot)

                # Base racing bar connecting pillars
                d_bar = rounded_rect_sdf(nx, ny, 0.50, 0.77, 0.275, 0.032, 0.028)
                a_bar = clamp01(0.5 - d_bar / aa)
                if a_bar > 0.0:
                    col = blend(col, royal, a_bar * 0.95)

            idx = (y * size + x) * 4
            buf[idx] = int(round(max(0.0, min(255.0, col[0]))))
            buf[idx + 1] = int(round(max(0.0, min(255.0, col[1]))))
            buf[idx + 2] = int(round(max(0.0, min(255.0, col[2]))))
            buf[idx + 3] = int(round(max(0.0, min(255.0, col[3]))))

    return bytes(buf)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for size in SIZES:
        out_path = OUT_DIR / f"icon-{size}.png"
        write_png(out_path, size, size, render_icon(size))
        print(f"Generated {out_path.relative_to(ROOT)} ({size}x{size})")


if __name__ == "__main__":
    main()
