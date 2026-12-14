# Laporan Pembuatan Aplikasi CV Digital Mahasiswa Berbasis Streamlit

| | |
|---|---|
| **Nama** | Muhamad Haekal Bilal |
| **NIM** | 2530801087 |
| **Jurusan** | Informatika |
| **File Program** | `cv.py` |

---

## 1. Pendahuluan

### 1.1 Latar Belakang
Curriculum Vitae (CV) adalah dokumen penting bagi mahasiswa untuk melamar magang, beasiswa, maupun pekerjaan. Umumnya CV dibuat secara statis menggunakan aplikasi pengolah kata. Pada tugas ini, CV dibuat dalam bentuk **aplikasi web interaktif** menggunakan **Streamlit**, sehingga data diri dapat diisi dan diubah secara langsung dan hasilnya tampil seketika (*real-time*).

### 1.2 Tujuan
1. Membuat aplikasi CV digital yang datanya dapat diisi melalui sidebar.
2. Mempelajari komponen-komponen dasar Streamlit (input, layout kolom, slider, progress bar, expander, dan download button).
3. Menampilkan data diri, pengalaman organisasi, sertifikat, dan tingkat keahlian secara visual.

---

## 2. Alat dan Teknologi

| Komponen | Keterangan |
|---|---|
| Bahasa Pemrograman | Python |
| Framework | Streamlit |
| Menjalankan aplikasi | `streamlit run cv.py` |

Instalasi library:

```bash
pip install streamlit
```

---

## 3. Deskripsi Aplikasi

Aplikasi terdiri dari dua area utama:

- **Sidebar (kiri)**: tempat pengguna memasukkan data (nama, NIM, jurusan, foto, bio, pengalaman organisasi, sertifikat) dan mengatur level kemahiran skill.
- **Area utama (kanan)**: menampilkan hasil CV berupa identitas, foto profil, pengalaman, sertifikat, keahlian teknis, kontak, serta tombol unduh data.

### 3.1 Fitur Utama

| No | Fitur | Komponen Streamlit |
|---|---|---|
| 1 | Pengaturan judul halaman | `st.set_page_config()` |
| 2 | Input nama, NIM, jurusan | `st.sidebar.text_input()` |
| 3 | Upload foto profil | `st.sidebar.file_uploader()` |
| 4 | Input bio & pengalaman | `st.sidebar.text_area()` |
| 5 | Opsi sertifikat | `st.sidebar.checkbox()` |
| 6 | Tata letak 2 kolom | `st.columns([4, 1])` |
| 7 | Pengaturan level skill | `st.sidebar.slider()` |
| 8 | Visualisasi skill | `st.progress()` |
| 9 | Detail kontak | `st.expander()` |
| 10 | Unduh data CV | `st.download_button()` |

---

## 4. Penjelasan Kode

### 4.1 Konfigurasi Halaman
```python
import streamlit as st
st.set_page_config(page_title="CV digital Mahasiswa")
```
Mengimpor Streamlit dan mengatur judul tab browser menjadi "CV digital Mahasiswa".

### 4.2 Sidebar untuk Input Data
```python
nama = st.sidebar.text_input("Nama Lengkap", "")
nim = st.sidebar.text_input("NIM", "")
jurusan = st.sidebar.text_input("Jurusan", "")
foto_profil = st.sidebar.file_uploader("Unggah Foto Profil (Opsional)", type=['png', 'jpg'])
deskripsi = st.sidebar.text_area("Deskripsi Singkat (Bio)", "")
pengalaman = st.sidebar.text_area("Pengalaman organisasi", "")
```
Setiap input disimpan ke dalam variabel yang nantinya ditampilkan di area utama. Foto bersifat opsional dan dibatasi untuk format PNG/JPG.

### 4.3 Checkbox Sertifikat
```python
sertifikat = st.sidebar.checkbox("apakah kamu punya sertifikat")
if sertifikat:
    st.success("Sertifikat berhasil ditambahkan")
    sertifikat = st.sidebar.text_area("masukkan sertifikat", "")
```
Jika checkbox dicentang, muncul kolom teks untuk mengisi daftar sertifikat. Nilai variabel `sertifikat` kemudian berubah dari `True/False` menjadi teks isian.

### 4.4 Area Utama (Layout Dua Kolom)
```python
kolom_kiri, kolom_kanan = st.columns([4, 1])
```
Layar dibagi dengan perbandingan **4 : 1**.

- **Kolom kiri**: nama, jurusan | NIM, pengalaman organisasi, dan sertifikat. Fungsi `.replace("\n", "  \n")` dipakai agar baris baru pada teks isian tampil sebagai baris baru di Markdown.
- **Kolom kanan**: foto profil (lebar 200 px) dan teks "tentang saya". Jika foto belum diunggah, tampil pesan `st.info("Belum ada foto yang diunggah.")`.

### 4.5 Keahlian Teknis
```python
skill_python = st.sidebar.slider("Python", 0, 100, 80)
skill_web = st.sidebar.slider("Web Development", 0, 100, 60)
skill_db = st.sidebar.slider("Database", 0, 100, 70)

st.progress(skill_python)
st.progress(skill_web)
st.progress(skill_db)
```
Tiga slider di sidebar (rentang 0–100) menentukan nilai progress bar di halaman utama, sehingga bar berubah seketika saat slider digeser.

### 4.6 Kontak dan Unduh Data
```python
with st.expander("Klik untuk melihat detail kontak"):
    st.write("📧 Email: ...")
    st.write("🐙 GitHub: ...")

data_cv = f"Nama: {nama}\nNIM: {nim}\nJurusan: {jurusan}"
st.download_button(label="📥 Download Data CV", data=data_cv, file_name="cv_app.txt")
```
Kontak disembunyikan dalam *expander* agar tampilan rapi. Tombol unduh menghasilkan file `cv_app.txt` berisi nama, NIM, dan jurusan.

---

## 5. Hasil Tampilan

### 5.1 Tampilan Bagian Atas
Menampilkan judul **Curiculum Vitae**, nama **Muhamad Haekal Bilal**, jurusan **Informatika | NIM: 2530801087**, pengalaman organisasi (*Magang di Mana Mana*), foto profil di kolom kanan, serta progress bar keahlian.

![Screenshot tampilan atas](Screenshot__12_.png)

### 5.2 Tampilan Bagian Bawah
Menampilkan slider **Atur Kemahiran Skill** di sidebar (Python 88, Web Development 70, Database 95), progress bar yang menyesuaikan nilai slider, bagian **Hubungi Saya** (expander), dan tombol **Download Data CV**.

![Screenshot tampilan bawah](Screenshot__13_.png)

> Catatan: letakkan file gambar screenshot di folder yang sama dengan laporan ini agar gambar muncul.

---

## 6. Cara Menjalankan Aplikasi

1. Pastikan Python sudah terpasang.
2. Install Streamlit: `pip install streamlit`
3. Buka terminal di folder `cv.py`.
4. Jalankan: `streamlit run cv.py`
5. Browser akan terbuka otomatis di `http://localhost:8501`.

---

## 7. Analisis dan Saran Pengembangan

Aplikasi sudah berjalan sesuai tujuan. Beberapa hal yang dapat diperbaiki:

| No | Temuan | Saran |
|---|---|---|
| 1 | Penulisan judul "Curiculum Vitae" | Perbaiki menjadi **Curriculum Vitae** |
| 2 | Variabel `sertifikat` dipakai untuk dua tipe data (boolean lalu string) | Pisahkan, misalnya `punya_sertifikat` dan `isi_sertifikat` |
| 3 | Pesan `st.success` muncul di area utama saat checkbox dicentang, padahal sertifikat belum diisi | Tampilkan pesan hanya jika teks sertifikat sudah terisi |
| 4 | Kolom bio kosong membuat tampilan "tentang saya :" tanpa isi | Tampilkan hanya jika bio diisi |
| 5 | Email dan GitHub pada kontak masih tertulis tetap (*hardcode*) | Jadikan input di sidebar agar sesuai data pemilik CV |
| 6 | Nama skill di `st.write(" *Python *")` tampil dengan tanda bintang karena ada spasi | Tulis `**Python**` atau `st.write("Python")` |
| 7 | File unduhan hanya berisi nama, NIM, dan jurusan | Tambahkan bio, pengalaman, sertifikat, dan skill |
| 8 | Judul "Keahlian Teknis" diletakkan setelah sidebar skill didefinisikan | Rapikan urutan kode agar semua slider berada dalam satu blok |

---

## 8. Kesimpulan

Aplikasi CV Digital berbasis Streamlit berhasil dibuat dengan fitur input data di sidebar, tampilan dua kolom, upload foto, visualisasi skill dengan progress bar, kontak dengan expander, dan unduh data. Streamlit terbukti memudahkan pembuatan aplikasi web interaktif hanya dengan Python tanpa perlu HTML, CSS, atau JavaScript. Ke depannya aplikasi dapat dikembangkan dengan penyimpanan data, ekspor ke PDF, dan tampilan yang lebih menarik.

---

## Lampiran: Kode Lengkap (`cv.py`)

```python
import streamlit as st
#pembuatan title halaman
st.set_page_config(page_title="CV digital Mahasiswa")

#pembuatan sidebar
st.sidebar.title ("pengaturan profile")
st.sidebar.write("Masukkan data diri Anda di bawah ini:")

#ketikan
nama = st.sidebar.text_input("Nama Lengkap", "")
nim = st.sidebar.text_input("NIM", "")
jurusan = st.sidebar.text_input("Jurusan", "")
foto_profil = st.sidebar.file_uploader("Unggah Foto Profil (Opsional)", type=['png', 'jpg'])
deskripsi = st.sidebar.text_area("Deskripsi Singkat (Bio)", "")
pengalaman = st.sidebar.text_area("Pengalaman organisasi", "")

sertifikat = st.sidebar.checkbox("apakah kamu punya sertifikat")
if sertifikat:
    st.success("Sertifikat berhasil ditambahkan")
    sertifikat = st.sidebar.text_area("masukkan sertifikat", "")
else:
    st.markdown("")

#area utama
st.title("Curiculum Vitae")
st.markdown("---------")

kolom_kiri, kolom_kanan = st.columns([4, 1])
with kolom_kiri :
    st.header(nama)
    st.markdown(f"{jurusan} | NIM: {nim} ")
    st.markdown("##### Pengalaman Organisasi")
    st.markdown(pengalaman.replace("\n", "  \n"))
    if sertifikat:
        st.markdown("### sertifikat")
    if sertifikat:
        st.markdown(sertifikat.replace("\n", " \n"))

with kolom_kanan:
    if foto_profil is not None:
        st.image(foto_profil, width=200, caption="Foto Profil")
    else:
        st.info("Belum ada foto yang diunggah.")

    st.write(f"tentang saya : {deskripsi}")

# - BAGIAN KEAHLIAN (SKILLS) -
st.markdown("### Keahlian Teknis")
st.sidebar.markdown(" -------")
st.sidebar.subheader("Atur Kemahiran Skill")
skill_python = st.sidebar.slider("Python", 0, 100, 80)
skill_web = st.sidebar.slider("Web Development", 0, 100, 60)
skill_db = st.sidebar.slider("Database", 0, 100, 70)

st.write(" *Python *")
st.progress(skill_python)
st.write(" *Web Development (HTML/CSS) *")
st.progress(skill_web)
st.write(" *Database (SQL) *")
st.progress(skill_db)

# - BAGIAN KONTAK -
st.markdown("### 🪪 Hubungi Saya")

with st.expander("Klik untuk melihat detail kontak"):
    st.write(f"📧 Email: raishakim847@gmail.com")
    st.write("🐙 GitHub: https://github.com/Putrarais")

data_cv = f"Nama: {nama}\nNIM: {nim}\nJurusan: {jurusan}"
st.download_button(label="📥 Download Data CV", data=data_cv, file_name="cv_app.txt")
```
