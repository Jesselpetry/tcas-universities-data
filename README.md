# tcas-universities-data

🇹🇭 ฐานข้อมูลมหาวิทยาลัย คณะ และสาขาในไทย (อ้างอิง TCAS) รูปแบบไฟล์ JSON แบบคลีนๆ พร้อมนำไปใช้งานสร้าง UI Dropdown หรือระบบค้นหาได้ทันที 🚀

---

## 📁 โครงสร้างโปรเจกต์

```
tcas-universities-data/
├── data/
│   ├── clean_universities.json    # 🌟 ข้อมูลพร้อมใช้ (university → faculty → program)
│   └── raw_data.json              # ข้อมูลดิบก่อนคลีน (เผื่อนำไปแปลงต่อ)
├── scripts/
│   ├── scraper.js                 # สคริปต์ดึงข้อมูลจากเว็บไซต์มหาวิทยาลัย
│   └── cleaner.py                 # สคริปต์แปลง raw_data.json → clean_universities.json
├── examples/
│   ├── nextjs-dropdown.tsx        # ตัวอย่าง Cascading Dropdown ด้วย Next.js + React
│   └── types.ts                   # TypeScript Interfaces สำหรับข้อมูล JSON
├── .gitignore
├── LICENSE                        # MIT License
└── README.md
```

---

## 🚀 เริ่มต้นใช้งาน

### ใช้ข้อมูลโดยตรง (แนะนำ)

ดาวน์โหลดหรือ fetch ไฟล์ [`data/clean_universities.json`](data/clean_universities.json) แล้วใช้ได้เลย:

```ts
// Next.js / Node.js
import universities from "./data/clean_universities.json";
```

```js
// Browser (fetch)
const res = await fetch(
  "https://raw.githubusercontent.com/Jesselpetry/tcas-universities-data/main/data/clean_universities.json"
);
const universities = await res.json();
```

---

## 📐 โครงสร้างข้อมูล JSON

```json
[
  {
    "id": 1,
    "name": "จุฬาลงกรณ์มหาวิทยาลัย",
    "name_en": "Chulalongkorn University",
    "short_name": "CU",
    "website": "https://www.chula.ac.th",
    "faculties": [
      {
        "id": 101,
        "name": "คณะวิศวกรรมศาสตร์",
        "name_en": "Faculty of Engineering",
        "programs": [
          {
            "id": 10101,
            "name": "วิศวกรรมคอมพิวเตอร์",
            "name_en": "Computer Engineering"
          }
        ]
      }
    ]
  }
]
```

### TypeScript Interfaces

ดูตัวอย่างได้ที่ [`examples/types.ts`](examples/types.ts):

```ts
interface Program  { id: number; name: string; name_en: string; }
interface Faculty  { id: number; name: string; name_en: string; programs: Program[]; }
interface University { id: number; name: string; name_en: string; short_name: string; website: string; faculties: Faculty[]; }
```

---

## 💡 ตัวอย่างการใช้งาน

### Cascading Dropdown (Next.js + React)

ดูตัวอย่างเต็มได้ที่ [`examples/nextjs-dropdown.tsx`](examples/nextjs-dropdown.tsx)

```tsx
import universities from "../data/clean_universities.json";

// เลือกมหาวิทยาลัย → คณะ → สาขา ได้ทันที
```

---

## 🛠 Scripts

### scraper.js — ดึงข้อมูลดิบ

```bash
npm install axios cheerio
node scripts/scraper.js
# ผลลัพธ์: data/raw_data.json
```

### cleaner.py — แปลงข้อมูลดิบให้พร้อมใช้

```bash
python scripts/cleaner.py
# ผลลัพธ์: data/clean_universities.json
```

---

## 🏫 มหาวิทยาลัยที่รวมอยู่ในข้อมูล

| # | ชื่อ | ชื่อย่อ |
|---|------|---------|
| 1 | จุฬาลงกรณ์มหาวิทยาลัย | CU |
| 2 | มหาวิทยาลัยมหิดล | MU |
| 3 | มหาวิทยาลัยธรรมศาสตร์ | TU |
| 4 | มหาวิทยาลัยเกษตรศาสตร์ | KU |
| 5 | มหาวิทยาลัยขอนแก่น | KKU |
| 6 | มหาวิทยาลัยเชียงใหม่ | CMU |
| 7 | มหาวิทยาลัยสงขลานครินทร์ | PSU |
| 8 | สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง | KMITL |
| 9 | มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี | KMUTT |
| 10 | มหาวิทยาลัยศิลปากร | SU |

---

## 🤝 Contributing

Pull requests ยินดีต้อนรับเสมอ! หากต้องการเพิ่มมหาวิทยาลัย คณะ หรือสาขา กรุณาแก้ไขที่ [`data/clean_universities.json`](data/clean_universities.json) แล้วเปิด PR

---

## 📄 License

[MIT](LICENSE) © 2026 Chatan Petry
