"""Prepare generated Kurdish expansion backgrounds and game asset atlas."""

from pathlib import Path

from PIL import Image


GRID_COLUMNS = 4
GRID_ROWS = 2
ATLAS_CELL = 256
CONTENT_SCALE = 0.5
BASELINE = 240
ALPHA_CUTOFF = 18


def prepare_background(source, output):
    image = Image.open(source).convert("RGB")
    image.save(output, "WEBP", lossless=True, method=6)
    print(f"Wrote {output} ({image.width}x{image.height})")


def prepare_atlas(source, output):
    master = Image.open(source).convert("RGBA")
    source_cell_width = master.width // GRID_COLUMNS
    source_cell_height = master.height // GRID_ROWS
    atlas = Image.new(
        "RGBA",
        (GRID_COLUMNS * ATLAS_CELL, GRID_ROWS * ATLAS_CELL),
        (0, 0, 0, 0),
    )

    for index in range(GRID_COLUMNS * GRID_ROWS):
        column = index % GRID_COLUMNS
        row = index // GRID_COLUMNS
        crop = master.crop((
            column * source_cell_width,
            row * source_cell_height,
            (column + 1) * source_cell_width,
            (row + 1) * source_cell_height,
        ))
        # The leopard's outer ice trail barely crosses into the golem cell in
        # the generated master. Clear that detached sliver before extraction.
        if index == 2:
            crop.paste((0, 0, 0, 0), (0, 0, 52, source_cell_height))
        alpha = crop.getchannel("A").point(
            lambda value: 0 if value <= ALPHA_CUTOFF else value
        )
        crop.putalpha(alpha)
        bbox = crop.getchannel("A").getbbox()
        if not bbox:
            raise RuntimeError(f"Generated asset cell {index} is empty")

        content = crop.crop(bbox)
        width = max(1, round(content.width * CONTENT_SCALE))
        height = max(1, round(content.height * CONTENT_SCALE))
        content = content.resize((width, height), Image.Resampling.LANCZOS)
        alpha = content.getchannel("A").point(
            lambda value: 0 if value <= 10 else value
        )
        content.putalpha(alpha)

        frame = Image.new("RGBA", (ATLAS_CELL, ATLAS_CELL), (0, 0, 0, 0))
        x = round((ATLAS_CELL - width) / 2)
        y = BASELINE - height
        frame.alpha_composite(content, (x, y))
        atlas.alpha_composite(frame, (column * ATLAS_CELL, row * ATLAS_CELL))

    atlas.save(output, optimize=True)
    print(f"Wrote {output} ({atlas.width}x{atlas.height})")


def main():
    root = Path(__file__).resolve().parents[1]
    public = root / "public" / "kurdish-expansion"
    source = root / "art-source"

    for name in ("zagros-storm", "hewraman-mist", "newroz-citadel"):
        prepare_background(source / f"{name}-source.png", public / f"{name}.webp")

    prepare_atlas(
        source / "kurdish-expansion-assets-transparent.png",
        public / "kurdish-assets.png",
    )


if __name__ == "__main__":
    main()
