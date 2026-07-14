"""Create lightweight, clean-alpha Kazhal sheets for the game renderer."""

from pathlib import Path

from PIL import Image


SOURCE_CELL = 256
GAME_CELL = 128
GRID = 5
ALPHA_CUTOFF = 40
GROUND_BASELINE = 126


def normalize(source, output):
    master = Image.open(source).convert("RGBA")
    expected = SOURCE_CELL * GRID
    if master.size != (expected, expected):
        raise RuntimeError(f"Expected a 1280x1280 Kazhal sheet, got {master.size}")

    cells = []
    for frame in range(GRID * GRID):
        column = frame % GRID
        row = frame // GRID
        box = (
            column * SOURCE_CELL,
            row * SOURCE_CELL,
            (column + 1) * SOURCE_CELL,
            (row + 1) * SOURCE_CELL,
        )
        cell = master.crop(box)
        alpha = cell.getchannel("A").point(
            lambda value: 0 if value <= ALPHA_CUTOFF else value
        )
        cell.putalpha(alpha)
        cell = cell.resize((GAME_CELL, GAME_CELL), Image.Resampling.LANCZOS)
        alpha = cell.getchannel("A").point(
            lambda value: 0 if value <= 12 else value
        )
        cell.putalpha(alpha)
        cells.append(cell)

    # Apply one shared vertical offset per animation. Contact frames reach the
    # ground while the run cycle keeps its intentional airborne differences.
    frame_boxes = [cell.getchannel("A").getbbox() for cell in cells]
    lowest_contact = max(box[3] for box in frame_boxes if box)
    ground_offset = GROUND_BASELINE - lowest_contact

    sheet = Image.new(
        "RGBA",
        (GAME_CELL * GRID, GAME_CELL * GRID),
        (0, 0, 0, 0),
    )
    for frame, cell in enumerate(cells):
        positioned = Image.new("RGBA", (GAME_CELL, GAME_CELL), (0, 0, 0, 0))
        positioned.alpha_composite(cell, (0, ground_offset))
        column = frame % GRID
        row = frame // GRID
        sheet.alpha_composite(positioned, (column * GAME_CELL, row * GAME_CELL))

    sheet.save(output, optimize=True)
    print(
        f"Wrote {output} ({sheet.width}x{sheet.height}); "
        f"ground offset {ground_offset}px"
    )


def main():
    root = Path(__file__).resolve().parents[1]
    asset_dir = root / "public" / "kurdish-warrior"
    normalize(asset_dir / "kazhal-walk.png", asset_dir / "kazhal-walk-game.png")
    normalize(asset_dir / "kazhal-run.png", asset_dir / "kazhal-run-game.png")


if __name__ == "__main__":
    main()
