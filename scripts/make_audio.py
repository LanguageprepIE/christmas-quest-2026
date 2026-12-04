"""Render the original underscore, cues and traditional tunes using stdlib + ffmpeg."""
import math
from array import array
from pathlib import Path
import subprocess
import tempfile
import wave

RATE = 24000
OUT = Path(__file__).resolve().parents[1] / "assets" / "audio"
TAU = math.tau


def render(name, seconds, notes):
    track = [0.0] * round(RATE * seconds)
    for start, midi, duration, volume, kind in notes:
        frequency = 440 * 2 ** ((midi - 69) / 12)
        offset = round(start * RATE)
        for i in range(round(duration * RATE)):
            t = i / RATE
            attack = min(1, t / (0.18 if kind == "pad" else 0.012))
            release = min(1, (duration - t) / (0.32 if kind == "pad" else 0.09))
            fundamental = math.sin(TAU * frequency * t)
            if kind == "pad":
                sample = 0.85 * fundamental + 0.15 * math.sin(TAU * frequency * 1.003 * t)
            else:
                decay = math.exp(-t * (8.5 if kind == "jingle" else 3.2))
                sample = decay * (0.74 * fundamental +
                                  0.17 * math.sin(TAU * frequency * 2.01 * t) +
                                  0.09 * math.sin(TAU * frequency * 3.58 * t))
            if offset + i < len(track):
                track[offset + i] += sample * attack * release * volume
    samples = array("h", (round(32760 * max(-1, min(1, sample))) for sample in track))
    with tempfile.TemporaryDirectory() as working:
        source = Path(working) / "clip.wav"
        with wave.open(str(source), "wb") as file:
            file.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
            file.writeframes(samples.tobytes())
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(source),
                        "-codec:a", "libmp3lame", "-b:a", "40k", str(OUT / (name + ".mp3"))],
                       check=True)


def tune(name, events, beat):
    notes = []
    position = 0.14
    for midi, beats in events:
        if midi:
            notes.append((position, midi, min(beats * beat * .96, 1.35), .47, "bell"))
        position += beats * beat
    render(name, position + .35, notes)


OUT.mkdir(parents=True, exist_ok=True)
tune("jingle-bells", [(64, 1), (64, 1), (64, 2), (64, 1), (64, 1), (64, 2),
                      (64, 1), (67, 1), (60, 1.5), (62, .5), (64, 4)], .37)
tune("silent-night", [(67, 1.5), (69, .5), (67, 1), (64, 3), (67, 1.5), (69, .5),
                      (67, 1), (64, 3), (74, 2), (74, 1), (71, 3), (72, 2), (72, 1), (67, 3)], .36)
render("sleigh", 3.7, [
    (start + ripple, midi, .31, volume, "jingle")
    for start in [.12, .72, 1.28, 1.84, 2.56, 3.12]
    for ripple, midi, volume in [(0, 94, .17), (.05, 101, .19), (.1, 97, .15), (.17, 91, .14)]
])
for name, pitches, gap, kind in [
    ("click", [83, 90], .065, "jingle"),
    ("star", [72, 76, 79, 84], .13, "bell"),
    ("gift", [67, 74, 76, 81, 84], .115, "bell"),
    ("celebrate", [72, 76, 79, 83, 84, 88, 91], .14, "bell")
]:
    render(name, len(pitches) * gap + .8,
           [(.025 + i * gap, pitch, .64, .31, kind) for i, pitch in enumerate(pitches)])

chords = [
    (48, 55, 59, 64, 67, 74), (45, 52, 57, 60, 64, 71),
    (41, 48, 57, 60, 65, 69), (43, 50, 57, 62, 67, 74),
    (48, 55, 60, 64, 71, 76), (40, 47, 55, 59, 64, 67),
    (41, 48, 57, 60, 64, 72), (43, 50, 55, 62, 67, 71)
]
score = []
for i, chord in enumerate(chords):
    start = i * 4
    score.extend((start + .03, note, 3.91, .063, "pad") for note in chord[:3])
    score.extend((start + beat, chord[index], 1.15, .16, "bell")
                 for beat, index in [(.2, 3), (1.05, 4), (1.9, 5), (2.65, 4)])
render("lanterns", 32, score)
