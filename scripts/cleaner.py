"""
cleaner.py
Script to transform raw_data.json (scraped/unstructured) into clean_universities.json.

Usage:
    python scripts/cleaner.py

Input:  data/raw_data.json
Output: data/clean_universities.json
"""

import json
import os
import re

RAW_PATH = os.path.join(os.path.dirname(__file__), "../data/raw_data.json")
CLEAN_PATH = os.path.join(os.path.dirname(__file__), "../data/clean_universities.json")


def clean_string(value: str) -> str:
    """Strip leading/trailing whitespace from a string."""
    if isinstance(value, str):
        return value.strip()
    return value


def clean_program(program_name: str, program_id: int) -> dict:
    """Convert a raw program name string into a clean program object."""
    return {
        "id": program_id,
        "name": clean_string(program_name),
        "name_en": "",  # Populate manually or via a translation API
    }


def clean_faculty(raw_faculty: dict, faculty_id: int, base_program_id: int) -> tuple[dict, int]:
    """
    Convert a raw faculty object into a clean faculty object.

    Returns the clean faculty dict and the next available program ID.
    """
    programs = []
    program_id = base_program_id
    for dept in raw_faculty.get("dept", []):
        programs.append(clean_program(dept, program_id))
        program_id += 1

    faculty = {
        "id": faculty_id,
        "name": clean_string(raw_faculty.get("fac_name", "")),
        "name_en": clean_string(raw_faculty.get("fac_name_en", "")),
        "programs": programs,
    }
    return faculty, program_id


def clean_university(raw_uni: dict, uni_id: int) -> dict:
    """Convert a raw university object into a clean university object."""
    faculties = []
    faculty_id = uni_id * 100 + 1
    program_id = uni_id * 10000 + 1

    for raw_fac in raw_uni.get("fac", []):
        faculty, program_id = clean_faculty(raw_fac, faculty_id, program_id)
        faculties.append(faculty)
        faculty_id += 1

    return {
        "id": uni_id,
        "name": clean_string(raw_uni.get("university_name", "")),
        "name_en": clean_string(raw_uni.get("university_name_en", "")),
        "short_name": clean_string(raw_uni.get("short", "")),
        "website": clean_string(raw_uni.get("url", "")),
        "faculties": faculties,
    }


def main():
    with open(RAW_PATH, encoding="utf-8") as f:
        raw_data = json.load(f)

    clean_data = []
    for idx, raw_uni in enumerate(raw_data, start=1):
        clean_uni = clean_university(raw_uni, idx)
        clean_data.append(clean_uni)

    os.makedirs(os.path.dirname(CLEAN_PATH), exist_ok=True)
    with open(CLEAN_PATH, "w", encoding="utf-8") as f:
        json.dump(clean_data, f, ensure_ascii=False, indent=2)

    print(f"Done! Cleaned data saved to {CLEAN_PATH}")
    print(f"Total universities: {len(clean_data)}")


if __name__ == "__main__":
    main()
