export interface Program {
  id: number;
  name: string;       // ชื่อสาขาภาษาไทย
  name_en: string;    // ชื่อสาขาภาษาอังกฤษ
}

export interface Faculty {
  id: number;
  name: string;       // ชื่อคณะภาษาไทย
  name_en: string;    // ชื่อคณะภาษาอังกฤษ
  programs: Program[];
}

export interface University {
  id: number;
  name: string;       // ชื่อมหาวิทยาลัยภาษาไทย
  name_en: string;    // ชื่อมหาวิทยาลัยภาษาอังกฤษ
  short_name: string; // ชื่อย่อ เช่น CU, TU, MU
  website: string;    // URL เว็บไซต์อย่างเป็นทางการ
  faculties: Faculty[];
}
