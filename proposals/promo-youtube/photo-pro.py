# TikTok profile photo, "pro" versions: the provided logo file unchanged (only scaled), flat backgrounds, no paper/shadow.
import sys
from PIL import Image, ImageDraw
S = 1080
logo = Image.open('shared/brand/ag-studio-logo.png').convert('RGBA')
out = sys.argv[1]
def place(bg, scale):
    im = Image.new('RGBA', (S, S), bg)
    n = round(S * scale); l = logo.resize((n, n), Image.LANCZOS)
    im.alpha_composite(l, ((S - n) // 2, (S - n) // 2)); return im.convert('RGB')
V = {
    'plein-cadre': place((178, 40, 46, 255), 1.04),   # red circle fills the round crop (tiny overscan hides the edge)
    'graphite': place((30, 34, 40, 255), 0.74),       # dark grey, never pure black
    'blanc': place((255, 255, 255, 255), 0.74),
}
for k, im in V.items(): im.save(f'{out}/Photo-profil-pro-{k}.png')
# preview: big circle + small circle (comment size) for each
B, s = 320, 56
P = Image.new('RGB', (3 * (B + 60) + 60, B + s + 140), (242, 243, 245)); d = ImageDraw.Draw(P)
for i, (k, im) in enumerate(V.items()):
    x = 60 + i * (B + 60)
    for size, y in ((B, 40), (s, B + 80)):
        c = im.resize((size, size), Image.LANCZOS); m = Image.new('L', (size, size), 0)
        ImageDraw.Draw(m).ellipse([0, 0, size - 1, size - 1], fill=255)
        P.paste(c, (x + (B - size) // 2 if size == B else x, y), m)
    d.text((x + s + 16, B + 96), k, fill=(40, 40, 40))
P.save(f'{out}/Apercu-pro.png')
print('ok')
