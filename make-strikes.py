"""Render three original, single impact effects for the picture counters.

The oscillators model vibrating material excited by a single strike. These
are one-shots with no sequencer. The game varies object size on player input.
Run separately to regenerate. The ordinary build uses the supplied WAVs.
"""
from math import exp, sin, tanh, pi
from pathlib import Path
from random import Random
from struct import pack
import wave

RATE = 32000
ROOT = Path(__file__).resolve().parent


def strike(filename, decay, level, modes, tap, tension=0):
    # Excite the shell, membrane, or tube just once.
    rng = Random(5519)
    points = []
    y = 0
    for i in range(round(decay * RATE)):
        t = i / RATE
        contact = rng.uniform(-1, 1)
        y = y * .63 + contact * .37
        transient = (y * .79 + contact * .21) * tap * exp(-t * 180)
        # A flexing drum head drops back to rest after the initial attack.
        tt = t + tension * (1 - exp(-t * 70))
        sample = sum(amp * sin(2*pi*hz*tt) * exp(-damp*t) for hz, amp, damp in modes)
        edge = (1 - exp(-1600*t)) * min(1, (decay-t)*48)
        points.append(tanh(sample + transient) * edge)
    peak = level * 32767 / max(map(abs, points))
    with wave.open(str(ROOT / filename), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(b''.join(pack('<h', round(x*peak)) for x in points))


if __name__ == '__main__':
    # Rattle of the striker and two slightly different flex modes of the rim.
    strike('IceClink.wav', .759, .339, [
        (755, .384, 8.4), (762, .154, 8.9), (1218, .17, 12.8),
        (2075, .116, 15.2), (3081, .082, 32), (4789, .073, 45)], .303)
    # Membrane and short wooden rim impact.
    strike('ParadeHit.wav', .466, .696, [
        (114, 1.18, 15), (185, .682, 19), (241, .448, 25),
        (317, .347, 17), (443, .133, 35), (862, .142, 61),
        (1394, .159, 74)], 1.433, .0073)
    # A pair of bamboo tubes touching.
    strike('HollowTap.wav', .285, .491, [
        (421, .611, 34), (886, .799, 36), (1813, .288, 68),
        (2614, .177, 75), (3422, .088, 87)], .868, .000792)

