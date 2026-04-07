"use client";

import { useState } from "react";
import type { University, Faculty, Program } from "./types";

// ดึงข้อมูลจากไฟล์ JSON โดยตรง (Next.js รองรับ import JSON)
import universitiesData from "../data/clean_universities.json";

const universities: University[] = universitiesData as University[];

export default function UniversityDropdown() {
  const [selectedUniversity, setSelectedUniversity] =
    useState<University | null>(null);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const handleUniversityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const uni = universities.find((u) => u.id === Number(e.target.value)) ?? null;
    setSelectedUniversity(uni);
    setSelectedFaculty(null);
    setSelectedProgram(null);
  };

  const handleFacultyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const fac =
      selectedUniversity?.faculties.find(
        (f) => f.id === Number(e.target.value)
      ) ?? null;
    setSelectedFaculty(fac);
    setSelectedProgram(null);
  };

  const handleProgramChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const prog =
      selectedFaculty?.programs.find(
        (p) => p.id === Number(e.target.value)
      ) ?? null;
    setSelectedProgram(prog);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 480 }}>
      <h2>เลือกมหาวิทยาลัย / คณะ / สาขา</h2>

      {/* ---- มหาวิทยาลัย ---- */}
      <div>
        <label htmlFor="university-select">มหาวิทยาลัย</label>
        <select
          id="university-select"
          value={selectedUniversity?.id ?? ""}
          onChange={handleUniversityChange}
          style={{ width: "100%", marginTop: "0.25rem" }}
        >
          <option value="">-- เลือกมหาวิทยาลัย --</option>
          {universities.map((uni) => (
            <option key={uni.id} value={uni.id}>
              {uni.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---- คณะ ---- */}
      <div>
        <label htmlFor="faculty-select">คณะ</label>
        <select
          id="faculty-select"
          value={selectedFaculty?.id ?? ""}
          onChange={handleFacultyChange}
          disabled={!selectedUniversity}
          style={{ width: "100%", marginTop: "0.25rem" }}
        >
          <option value="">-- เลือกคณะ --</option>
          {selectedUniversity?.faculties.map((fac) => (
            <option key={fac.id} value={fac.id}>
              {fac.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---- สาขา ---- */}
      <div>
        <label htmlFor="program-select">สาขา</label>
        <select
          id="program-select"
          value={selectedProgram?.id ?? ""}
          onChange={handleProgramChange}
          disabled={!selectedFaculty}
          style={{ width: "100%", marginTop: "0.25rem" }}
        >
          <option value="">-- เลือกสาขา --</option>
          {selectedFaculty?.programs.map((prog) => (
            <option key={prog.id} value={prog.id}>
              {prog.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---- สรุปที่เลือก ---- */}
      {selectedProgram && (
        <div
          style={{
            marginTop: "0.5rem",
            padding: "0.75rem",
            background: "#f0f4ff",
            borderRadius: 8,
          }}
        >
          <p>
            <strong>มหาวิทยาลัย:</strong> {selectedUniversity?.name}
          </p>
          <p>
            <strong>คณะ:</strong> {selectedFaculty?.name}
          </p>
          <p>
            <strong>สาขา:</strong> {selectedProgram.name}
          </p>
        </div>
      )}
    </div>
  );
}
