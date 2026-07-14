"""Normalize the AI-authored Rojin sheet into fast, exact game cells."""

from pathlib import Path
from statistics import median

from PIL import Image


COLS = 8
ROWS = 3
CELL = 128
BASELINE = 126
ALPHA_CUTOFF = 20


def alpha_bbox(image):
    alpha = image.getchannel("A")
    mask = alpha.point(lambda value: 255 if value > ALPHA_CUTOFF else 0)
    return mask.getbbox()


def content_runs(projection, merge_gap=4):
    runs = []
    start = None
    for index, occupied in enumerate(projection):
        if occupied and start is None:
            start = index
        elif not occupied and start is not None:
            runs.append([start, index - 1])
            start = None
    if start is not None:
        runs.append([start, len(projection) - 1])

    merged = []
    for start, end in runs:
        if merged and start - merged[-1][1] - 1 <= merge_gap:
            merged[-1][1] = end
        else:
            merged.append([start, end])
    return merged


def normalize(source, output):
    master = Image.open(source).convert("RGBA")
    sheet = Image.new("RGBA", (COLS * CELL, ROWS * CELL), (0, 0, 0, 0))

    content_mask = master.getchannel("A").point(
        lambda value: 255 if value > ALPHA_CUTOFF else 0
    )
    x_projection, y_projection = content_mask.getprojection()
    column_runs = content_runs(x_projection)
    row_runs = content_runs(y_projection)
    if len(column_runs) != COLS or len(row_runs) != ROWS:
        raise RuntimeError(
            f"Expected {COLS} columns and {ROWS} rows; "
            f"detected {len(column_runs)} columns and {len(row_runs)} rows"
        )

    column_centers = [(start + end) / 2 for start, end in column_runs]
    row_centers = [(start + end) / 2 for start, end in row_runs]
    source_cell_width = round(median(
        right - left for left, right in zip(column_centers, column_centers[1:])
    ))
    source_cell_height = round(median(
        bottom - top for top, bottom in zip(row_centers, row_centers[1:])
    ))

    for row in range(ROWS):
        for column in range(COLS):
            # The generated master has even visual spacing but uneven outer
            # margins. Crop around detected content centers, not mathematical
            # image eighths, so braids and limbs never cross frame boundaries.
            left = round(column_centers[column] - source_cell_width / 2)
            right = left + source_cell_width
            top = round(row_centers[row] - source_cell_height / 2)
            bottom = top + source_cell_height
            frame = master.crop((left, top, right, bottom))
            frame = frame.resize((CELL, CELL), Image.Resampling.LANCZOS)
            alpha = frame.getchannel("A").point(
                lambda value: 0 if value <= ALPHA_CUTOFF else value
            )
            frame.putalpha(alpha)

            bbox = alpha_bbox(frame)
            if not bbox:
                continue

            center_x = (bbox[0] + bbox[2]) / 2
            offset_x = round(CELL / 2 - center_x)
            offset_y = BASELINE - bbox[3]
            aligned = Image.new("RGBA", (CELL, CELL), (0, 0, 0, 0))
            aligned.alpha_composite(frame, (offset_x, offset_y))
            sheet.alpha_composite(aligned, (column * CELL, row * CELL))

    sheet.save(output, optimize=True)
    return sheet


def main():
    root = Path(__file__).resolve().parents[1]
    source = root / "art-source" / "rojin-transparent-master.png"
    output = root / "public" / "kurdish-warrior" / "warrior-girl-spritesheet.png"
    sheet = normalize(source, output)
    print(f"Wrote {output} ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    main()
