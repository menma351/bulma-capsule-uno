#!/usr/bin/env python3
"""
Generador y validador de baraja para Bulma's Capsule UNO
Lenguaje: Python
"""

import random
import json

teams = {
    "azul": {
        "name": "DBZ",
        "characters": ["Bulma", "Milk", "Videl", "Android 18"]
    },
    "rojo": {
        "name": "MHA",
        "characters": ["Ochaco Uraraka", "Momo Yaoyorozu", "Tsuyu Asui", "Mina Ashido"]
    },
    "amarillo": {
        "name": "Dragon Ball",
        "characters": ["Goku", "Vegeta", "Gohan", "Piccolo"]
    },
    "negro": {
        "name": "Vore Special",
        "characters": ["Vorella", "Predadora", "Glotona", "Capsule"]
    }
}

def generate_deck():
    deck = []
    colors = list(teams.keys())
    numbers = list(range(10))
    specials = ["+2", "+4", "Reverse", "Skip", "Wild", "Vore", "Digestión", "Comer"]

    for color in colors:
        for n in numbers:
            char = random.choice(teams[color]["characters"])
            deck.append({"color": color, "value": n, "name": str(n), "character": char})
            if n != 0:
                deck.append({"color": color, "value": n, "name": str(n), "character": char})
        for s in specials[:5]:
            char = random.choice(teams[color]["characters"])
            deck.append({"color": color, "value": s, "name": s, "special": True, "character": char})

    # Extra negras
    for _ in range(4):
        char = random.choice(teams["negro"]["characters"])
        deck.append({"color": "negro", "value": "Vore", "name": "Vore", "special": True, "character": char})

    random.shuffle(deck)
    return deck

def stats(deck):
    from collections import Counter
    colors = Counter(c["color"] for c in deck)
    specials = sum(1 for c in deck if c.get("special"))
    return {
        "total": len(deck),
        "by_color": dict(colors),
        "specials": specials
    }

if __name__ == "__main__":
    deck = generate_deck()
    print(json.dumps(stats(deck), indent=2))
    print(f"\nBaraja generada con {len(deck)} cartas.")
