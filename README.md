# 4asec Portfolio (`4asec.github.io/portofolio`)

Personal portfolio site for **Muhammad Raffa Danendra (`4asec`)** — AI Systems & Cybersecurity student at Politeknik Negeri Malang.

## Managing Assets

### 1. Certificates (`assets/certificates/`)
Certificates are organized by category subfolder:
- `assets/certificates/sports/` — Karate & O2SN certificates
- `assets/certificates/tech/` — Hackathon & hardware awards
- `assets/certificates/research/` — Research & proposal certificates

To add a new certificate, place the optimized image in the matching subfolder and add an entry to `CERT_DECKS.<category>.items` in `app.js`:

```js
{
  id: "CRT-10",
  title: "Nama Sertifikat / Penghargaan",
  issuer: "Nama Penerbit",
  year: "2026",
  credentialId: "NO/ID/RESMI", // optional
  proofType: "image",
  proofUrl: "assets/certificates/tech/nama-file.jpg"
}
```

### 2. Project Screenshots (`assets/projects/`)
Each project has its own screenshot folder:
- `assets/projects/waaiscr/`
- `assets/projects/asa-ai/`
- `assets/projects/nusavision/`
- `assets/projects/xploit/`
- `assets/projects/nullbyte-cli/`
- `assets/projects/sign-glove/`
- `assets/projects/hydrogrid/`

To display screenshots inside a project's `.readme-card` modal, add entries to `screenshots` in `PROJECTS_BY_SLUG.<slug>` in `app.js`:

```js
screenshots: [
  {
    src: "assets/projects/waaiscr/demo-1.png",
    caption: "Auto-Summary Link Curator",
    desc: "Cuplikan bot merangkum tautan dan memberi nomor kategori otomatis di WhatsApp."
  }
]
```

When `screenshots` is empty (`[]`), nothing extra is rendered in the modal.
