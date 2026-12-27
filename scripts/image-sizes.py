import glob
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..")
PUBLIC = os.path.join(ROOT, "public")
OUT = os.path.join(ROOT, "src", "lib", "image-sizes.ts")

entries = []
for path in sorted(glob.glob(os.path.join(PUBLIC, "**", "*.jpg"), recursive=True)):
    with Image.open(path) as image:
        width, height = image.size
    src = "/" + os.path.relpath(path, PUBLIC).replace(os.sep, "/")
    entries.append(f'  "{src}": [{width}, {height}],')

with open(OUT, "w") as file:
    file.write("export const IMAGE_SIZES: Readonly<Record<string, readonly [number, number]>> = {\n")
    file.write("\n".join(entries))
    file.write("\n};\n")
print(len(entries))
