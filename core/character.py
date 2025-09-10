import os
import time
import pyautogui
import core.state as state
from core.recognizer import match_template

def select_character():
    if not state.SELECTED_CHARACTER:
        print("[INFO] No character selected in config, skipping character selection")
        return False
    target = f"assets/character/{state.SELECTED_CHARACTER}.png"
    pyautogui.moveTo(x=560, y=680)
    found = False
    for i in range(12):
        if i > 8:
            time.sleep(0.5)
        for _ in range(8):
            pyautogui.scroll(-400)
        if click_character(target):
            found = True
            break
    if not found:
        for _ in range(12):
            pyautogui.scroll(400)
        if click_character(target):
            found = True

    if not found:
        print(f"[WARNING] Character {state.SELECTED_CHARACTER} not found in selection menu")
    return found

def click_character(target: str) -> bool:
    hits = match_template(target, threshold=0.82)
    if hits:
        x, y, w, h = hits[0]
        print(f"[INFO] Found {state.SELECTED_CHARACTER} at ({x}, {y})")
        pyautogui.click(x=x + w // 2, y=y + h // 2, duration=0.15)
        return True
    return False


def is_character_match(character: str):
    return character == state.SELECTED_CHARACTER
