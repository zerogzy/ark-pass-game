"""芯片图标：自己画的，不用官方素材。同一块芯片外壳，中间的符号和颜色各不相同。"""
import math

from PIL import Image, ImageChops, ImageDraw, ImageFilter

SIZE = 768
MID = SIZE / 2
THICK = 34


def line(pen, points, thick=THICK):
    pen.line(points, fill=255, width=thick, joint='curve')
    for x, y in (points[0], points[-1]):
        pen.ellipse((x - thick / 2, y - thick / 2, x + thick / 2, y + thick / 2), fill=255)


def arc(pen, radius, start, end, x=MID, y=MID, thick=THICK):
    turn = [math.radians(start + (end - start) * i / 48) for i in range(49)]
    line(pen, [(x + radius * math.cos(a), y + radius * math.sin(a)) for a in turn], thick)


def dot(pen, x, y, radius):
    pen.ellipse((x - radius, y - radius, x + radius, y + radius), fill=255)


def nimble(pen):
    for x in (270, 390):
        line(pen, [(x, 270), (x + 110, 384), (x, 498)], 42)


def hold(pen):
    arc(pen, 100, 180, 360, y=370, thick=62)
    for x in (284, 484):
        pen.rectangle((x - 31, 370, x + 31, 440), fill=255)
        pen.rectangle((x - 31, 462, x + 31, 510), fill=255)


def circuit(pen):
    line(pen, [(384, 510), (384, 384), (280, 290)])
    line(pen, [(384, 384), (488, 290)])
    for x, y in ((384, 510), (280, 280), (488, 280)):
        dot(pen, x, y, 40)


def echo(pen):
    dot(pen, 290, 384, 44)
    arc(pen, 120, -50, 50, x=290)
    arc(pen, 210, -46, 46, x=290)


def recall(pen):
    arc(pen, 110, -200, 60)
    pen.polygon([(215, 350), (345, 350), (280, 455)], fill=255)


def light(pen):
    line(pen, [(290, 270), (478, 270)], 42)
    line(pen, [(384, 345), (384, 440)], 42)
    pen.polygon([(290, 420), (478, 420), (384, 520)], fill=255)


def over(pen):
    pen.polygon([(430, 235), (270, 415), (372, 415), (335, 535), (500, 345), (395, 345)], fill=255)


def prime(pen):
    line(pen, [(290, 270), (290, 498)], 44)
    pen.polygon([(350, 260), (350, 508), (520, 384)], fill=255)


def relay(pen):
    for y, way in ((320, 1), (448, -1)):
        line(pen, [(384 - 110 * way, y), (384 + 60 * way, y)])
        pen.polygon([(384 + 50 * way, y - 55), (384 + 50 * way, y + 55), (384 + 135 * way, y)], fill=255)


def reap(pen):
    dot(pen, 390, 390, 145)
    pen.ellipse((180, 290, 450, 560), fill=0)
    line(pen, [(265, 510), (420, 355)], 26)


def notch(pen):
    for x in (280, 350, 420, 490):
        line(pen, [(x, 270), (x, 498)], 32)
    line(pen, [(250, 455), (520, 313)], 30)


def charge(pen):
    pen.rounded_rectangle((270, 285, 498, 520), 26, outline=255, width=30)
    pen.rectangle((340, 245, 428, 290), fill=255)
    line(pen, [(384, 345), (384, 460)], 30)
    line(pen, [(327, 402), (441, 402)], 30)


def resonate(pen):
    for shift in (-70, 0, 70):
        wave = [(250 + i * 5.4, 384 + shift + 42 * math.sin(i / 50 * math.tau * 1.5)) for i in range(51)]
        line(pen, wave, 28)


GLYPHS = {
    'nimble': (nimble, (95, 226, 190)), 'hold': (hold, (240, 96, 96)),
    'circuit': (circuit, (92, 176, 255)), 'echo': (echo, (178, 134, 255)),
    'recall': (recall, (120, 220, 120)), 'light': (light, (180, 226, 255)),
    'over': (over, (255, 146, 54)), 'prime': (prime, (255, 214, 92)),
    'relay': (relay, (72, 212, 226)), 'reap': (reap, (236, 84, 140)),
    'notch': (notch, (222, 190, 140)), 'charge': (charge, (186, 236, 76)),
    'resonate': (resonate, (140, 150, 255)),
}


def shade(mask, color):
    layer = Image.new('RGBA', mask.size, (*color, 0))
    layer.putalpha(mask)
    return layer


def chip(name):
    """外壳用符号同色的暗调，小图下只靠颜色和符号也分得开。"""
    draw, color = GLYPHS[name]
    dark = tuple(int(c * 0.2 + 12) for c in color)
    edge = tuple(int(c * 0.75) for c in color)
    base = Image.new('RGBA', (SIZE, SIZE))
    pen = ImageDraw.Draw(base)
    for at in (230, 332, 436, 538):
        for box in ((at - 22, 50, at + 22, 718), (50, at - 22, 718, at + 22)):
            pen.rounded_rectangle(box, 14, fill=(214, 204, 176, 255))
    pen.rounded_rectangle((104, 104, 664, 664), 70, fill=(*dark, 255), outline=(*edge, 255), width=20)
    pen.rounded_rectangle((158, 158, 610, 610), 40, outline=(*edge, 110), width=8)
    pen.polygon([(128, 200), (128, 128), (200, 128)], fill=(*edge, 255))
    glyph = Image.new('L', (SIZE, SIZE))
    draw(ImageDraw.Draw(glyph))
    glow = ImageChops.add(glyph.filter(ImageFilter.GaussianBlur(34)), glyph.filter(ImageFilter.GaussianBlur(12)))
    base = Image.alpha_composite(base, shade(glow, color))
    bright = tuple(int(c * 0.3 + 178) for c in color)
    return Image.alpha_composite(base, shade(glyph, bright))
