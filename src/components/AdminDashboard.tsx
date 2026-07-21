import { ChangeEvent, ReactNode, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  FileJson,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  RotateCcw,
  Save,
  Settings2,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  exportContent,
  importContent,
  loadContent,
  logoutAdmin,
  resetContent,
  saveContent,
} from '../lib/contentStore'
import type { ContentData } from '../types'

type JsonValue = string | number | boolean | null | JsonObject | JsonValue[]
interface JsonObject { [key: string]: JsonValue }
type PathPart = string | number

const sectionLabels: Record<keyof ContentData, { label: string; description: string }> = {
  general: { label: 'Identitas & Tema', description: 'Nama perusahaan, metadata, warna, dan WhatsApp.' },
  nav: { label: 'Header & Navigasi', description: 'Menu utama dan tombol konsultasi.' },
  hero: { label: 'Hero / Banner', description: 'Konten utama yang pertama dilihat pengunjung.' },
  servicesIntro: { label: 'Pengantar Layanan', description: 'Judul dan deskripsi bagian layanan.' },
  services: { label: 'Daftar Layanan', description: 'Tambah, hapus, dan ubah seluruh layanan.' },
  about: { label: 'Tentang Kami', description: 'Profil perusahaan, gambar, dan keunggulan.' },
  stats: { label: 'Statistik', description: 'Angka pencapaian atau kredibilitas perusahaan.' },
  processIntro: { label: 'Pengantar Proses', description: 'Judul bagian alur pendampingan.' },
  process: { label: 'Tahapan Proses', description: 'Alur kerja dari konsultasi sampai audit.' },
  differentiator: { label: 'Keunggulan', description: 'Alasan klien memilih SIPRIMA SOLUSI.' },
  testimonialsIntro: { label: 'Pengantar Testimoni', description: 'Judul dan deskripsi testimoni.' },
  testimonials: { label: 'Testimoni', description: 'Kelola testimoni dan identitas pemberi.' },
  faqIntro: { label: 'Pengantar FAQ', description: 'Judul dan deskripsi pertanyaan umum.' },
  faqs: { label: 'FAQ', description: 'Pertanyaan dan jawaban yang sering diajukan.' },
  cta: { label: 'Call to Action', description: 'Banner ajakan berkonsultasi.' },
  contact: { label: 'Kontak & Formulir', description: 'Alamat, telepon, email, dan label formulir.' },
  footer: { label: 'Footer', description: 'Deskripsi, tautan, layanan, dan hak cipta.' },
}

const fieldLabels: Record<string, string> = {
  companyName: 'Nama Perusahaan', companyShortName: 'Nama Singkat', tagline: 'Tagline', logoText: 'Teks Logo',
  browserTitle: 'Judul Tab Browser', metaDescription: 'Deskripsi SEO', primaryColor: 'Warna Utama', accentColor: 'Warna Aksen',
  whatsappNumber: 'Nomor WhatsApp', whatsappMessage: 'Pesan WhatsApp Awal', floatingWhatsappLabel: 'Label WhatsApp Melayang', items: 'Daftar Menu', ctaLabel: 'Label Tombol Utama',
  label: 'Label', href: 'Tautan / Anchor', eyebrow: 'Label Kecil', title: 'Judul', highlightedTitle: 'Judul Sorotan',
  description: 'Deskripsi', primaryButton: 'Tombol Utama', secondaryButton: 'Tombol Kedua', trustLabel: 'Label Kepercayaan',
  trustItems: 'Poin Kepercayaan', imageUrl: 'URL Gambar', floatingCardTitle: 'Judul Kartu Melayang', floatingCardText: 'Deskripsi Kartu Melayang', sealText: 'Teks Segel', scrollLabel: 'Label Gulir', cardLinkLabel: 'Label Tautan Kartu',
  icon: 'Nama Ikon', bullets: 'Poin Layanan', description1: 'Paragraf Pertama', description2: 'Paragraf Kedua', features: 'Daftar Keunggulan',
  cardValue: 'Nilai Kartu', cardLabel: 'Label Kartu', linkLabel: 'Label Tautan', value: 'Nilai', number: 'Nomor', points: 'Daftar Poin', buttonLabel: 'Label Tombol',
  quote: 'Isi Testimoni', name: 'Nama', role: 'Jabatan', company: 'Perusahaan', question: 'Pertanyaan', answer: 'Jawaban',
  addressLabel: 'Label Alamat', address: 'Alamat', phoneLabel: 'Label Telepon', phone: 'Telepon', emailLabel: 'Label Email', email: 'Email',
  hoursLabel: 'Label Jam Operasional', hours: 'Jam Operasional', formTitle: 'Judul Formulir', namePlaceholder: 'Placeholder Nama',
  companyPlaceholder: 'Placeholder Perusahaan', emailPlaceholder: 'Placeholder Email', servicePlaceholder: 'Placeholder Layanan',
  messagePlaceholder: 'Placeholder Pesan', submitLabel: 'Label Tombol Kirim', linkTitle: 'Judul Navigasi', serviceTitle: 'Judul Layanan',
  contactTitle: 'Judul Kontak', serviceLinks: 'Daftar Layanan Footer', copyright: 'Teks Hak Cipta', adminLabel: 'Label Admin',
}

function humanLabel(key: string) {
  return fieldLabels[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase())
}

function getAtPath(root: JsonValue, path: PathPart[]): JsonValue {
  return path.reduce<JsonValue>((current, part) => {
    if (Array.isArray(current) && typeof part === 'number') return current[part]
    if (current && typeof current === 'object' && !Array.isArray(current) && typeof part === 'string') return current[part]
    return null
  }, root)
}

function setAtPath<T>(root: T, path: PathPart[], value: JsonValue): T {
  const clone = structuredClone(root) as unknown as JsonValue
  let current = clone
  path.slice(0, -1).forEach((part) => {
    if (Array.isArray(current) && typeof part === 'number') current = current[part]
    else if (current && typeof current === 'object' && !Array.isArray(current) && typeof part === 'string') current = current[part]
  })
  const finalPart = path[path.length - 1]
  if (Array.isArray(current) && typeof finalPart === 'number') current[finalPart] = value
  else if (current && typeof current === 'object' && !Array.isArray(current) && typeof finalPart === 'string') current[finalPart] = value
  return clone as unknown as T
}

function blankFromTemplate(value: JsonValue): JsonValue {
  if (Array.isArray(value)) return []
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, blankFromTemplate(child)]))
  }
  if (typeof value === 'boolean') return false
  if (typeof value === 'number') return 0
  return ''
}

function FieldShell({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <div className="admin-field"><label>{label}</label>{children}{hint && <small>{hint}</small>}</div>
}

function RecursiveEditor({
  value,
  path,
  fieldKey,
  onChange,
}: {
  value: JsonValue
  path: PathPart[]
  fieldKey: string
  onChange: (path: PathPart[], value: JsonValue) => void
}) {
  if (typeof value === 'string') {
    const isColor = fieldKey.toLowerCase().includes('color') && /^#[0-9a-fA-F]{6}$/.test(value)
    const isLong = value.length > 90 || ['description', 'answer', 'quote', 'message', 'metaDescription'].some((item) => fieldKey.toLowerCase().includes(item.toLowerCase()))
    const isIcon = fieldKey === 'icon'
    if (isColor) {
      return <FieldShell label={humanLabel(fieldKey)}><div className="color-input"><input type="color" value={value} onChange={(e) => onChange(path, e.target.value)} /><input value={value} onChange={(e) => onChange(path, e.target.value)} /></div></FieldShell>
    }
    if (isIcon) {
      return <FieldShell label={humanLabel(fieldKey)} hint="Pilihan: badge, shield, chart, factory, users, file, globe, check"><select value={value} onChange={(e) => onChange(path, e.target.value)}>{['badge','shield','chart','factory','users','file','globe','check'].map((icon) => <option key={icon}>{icon}</option>)}</select></FieldShell>
    }
    return <FieldShell label={humanLabel(fieldKey)}>{isLong ? <textarea rows={4} value={value} onChange={(e) => onChange(path, e.target.value)} /> : <input value={value} onChange={(e) => onChange(path, e.target.value)} />}</FieldShell>
  }

  if (typeof value === 'number') {
    return <FieldShell label={humanLabel(fieldKey)}><input type="number" value={value} onChange={(e) => onChange(path, Number(e.target.value))} /></FieldShell>
  }

  if (typeof value === 'boolean') {
    return <FieldShell label={humanLabel(fieldKey)}><label className="admin-switch"><input type="checkbox" checked={value} onChange={(e) => onChange(path, e.target.checked)} /><span /></label></FieldShell>
  }

  if (Array.isArray(value)) {
    const primitiveArray = value.every((item) => typeof item === 'string' || typeof item === 'number')
    return (
      <div className="admin-array-block">
        <div className="admin-array-header"><div><strong>{humanLabel(fieldKey)}</strong><small>{value.length} item</small></div><button type="button" className="admin-mini-button" onClick={() => onChange(path, [...value, blankFromTemplate(value[0] ?? '')])}><Plus size={15} />Tambah</button></div>
        <div className={primitiveArray ? 'admin-simple-list' : 'admin-card-list'}>
          {value.map((item, index) => (
            <div className={primitiveArray ? 'admin-simple-item' : 'admin-repeat-card'} key={`${path.join('.')}-${index}`}>
              {!primitiveArray && <div className="admin-repeat-title"><strong>Item {index + 1}</strong><button type="button" onClick={() => onChange(path, value.filter((_, itemIndex) => itemIndex !== index))}><Trash2 size={16} /></button></div>}
              {primitiveArray ? (
                <><input value={String(item)} onChange={(e) => onChange([...path, index], e.target.value)} /><button type="button" onClick={() => onChange(path, value.filter((_, itemIndex) => itemIndex !== index))}><Trash2 size={16} /></button></>
              ) : (
                <RecursiveEditor value={item} path={[...path, index]} fieldKey={`${fieldKey}-${index + 1}`} onChange={onChange} />
              )}
            </div>
          ))}
          {value.length === 0 && <div className="admin-empty-state">Belum ada item. Klik “Tambah” untuk membuat konten baru.</div>}
        </div>
      </div>
    )
  }

  if (value && typeof value === 'object') {
    return <div className="admin-object-grid">{Object.entries(value).map(([key, child]) => <RecursiveEditor key={`${path.join('.')}-${key}`} value={child} path={[...path, key]} fieldKey={key} onChange={onChange} />)}</div>
  }

  return null
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const fileInput = useRef<HTMLInputElement>(null)
  const [content, setContent] = useState<ContentData>(() => loadContent())
  const [activeSection, setActiveSection] = useState<keyof ContentData>('general')
  const [dirty, setDirty] = useState(false)
  const [saved, setSaved] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [notice, setNotice] = useState('')

  const activeInfo = sectionLabels[activeSection]
  const currentValue = useMemo(() => content[activeSection] as unknown as JsonValue, [content, activeSection])

  const update = (path: PathPart[], value: JsonValue) => {
    const fullPath = [activeSection, ...path]
    setContent((previous) => setAtPath(previous, fullPath, value))
    setDirty(true)
    setSaved(false)
  }

  const save = () => {
    saveContent(content)
    setDirty(false)
    setSaved(true)
    setNotice('Perubahan berhasil disimpan di browser ini.')
    window.setTimeout(() => { setSaved(false); setNotice('') }, 2600)
  }

  const importFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const imported = await importContent(file)
      setContent(imported)
      setDirty(false)
      setNotice('File JSON berhasil diimpor.')
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Gagal mengimpor file.')
    } finally {
      event.target.value = ''
    }
  }

  const doReset = () => {
    const fresh = resetContent()
    setContent(fresh)
    setDirty(false)
    setConfirmReset(false)
    setNotice('Konten dikembalikan ke versi awal.')
  }

  const logout = () => {
    logoutAdmin()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-open' : ''}`}>
        <div className="admin-sidebar-head"><div className="brand-mark">SS</div><div><strong>SIPRIMA CMS</strong><small>Local Content Manager</small></div><button onClick={() => setSidebarOpen(false)}><X size={20} /></button></div>
        <div className="admin-sidebar-label">CONTENT SECTIONS</div>
        <nav>
          {(Object.keys(sectionLabels) as (keyof ContentData)[]).map((key) => (
            <button className={activeSection === key ? 'active' : ''} key={key} onClick={() => { setActiveSection(key); setSidebarOpen(false) }}><span>{sectionLabels[key].label}</span><ChevronRight size={16} /></button>
          ))}
        </nav>
        <div className="admin-sidebar-footer"><a href="/" target="_blank" rel="noreferrer"><ExternalLink size={16} />Lihat Website</a><button onClick={logout}><LogOut size={16} />Keluar</button></div>
      </aside>
      {sidebarOpen && <button className="admin-sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Tutup sidebar" />}

      <main className="admin-main">
        <header className="admin-topbar">
          <div><button className="admin-mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button><LayoutDashboard size={20} /><span>Dashboard Konten</span></div>
          <div className="admin-top-actions">
            <input ref={fileInput} type="file" accept="application/json" hidden onChange={importFile} />
            <button className="admin-icon-button" onClick={() => fileInput.current?.click()} title="Impor JSON"><Upload size={18} /><span>Impor</span></button>
            <button className="admin-icon-button" onClick={() => exportContent(content)} title="Ekspor JSON"><Download size={18} /><span>Ekspor</span></button>
            <a className="admin-icon-button" href="/" target="_blank" rel="noreferrer"><ExternalLink size={18} /><span>Preview</span></a>
            <button className={`admin-save-button ${saved ? 'saved' : ''}`} onClick={save}><Save size={18} />{saved ? 'Tersimpan' : 'Simpan Perubahan'}</button>
          </div>
        </header>

        <div className="admin-content">
          <section className="admin-page-heading">
            <div><span className="admin-overline"><Settings2 size={15} /> CONTENT EDITOR</span><h1>{activeInfo.label}</h1><p>{activeInfo.description}</p></div>
            <div className={`save-status ${dirty ? 'unsaved' : ''}`}>{dirty ? <><AlertTriangle size={16} />Belum disimpan</> : <><Check size={16} />Semua perubahan tersimpan</>}</div>
          </section>

          {notice && <div className="admin-notice"><FileJson size={18} />{notice}</div>}

          <section className="admin-editor-panel">
            <div className="admin-editor-panel-head"><div><strong>Edit Konten</strong><small>Perubahan baru tampil setelah tombol “Simpan Perubahan” ditekan.</small></div><button className="admin-danger-text" onClick={() => setConfirmReset(true)}><RotateCcw size={16} />Reset Semua</button></div>
            <div className="admin-editor-body"><RecursiveEditor value={currentValue} path={[]} fieldKey={activeSection} onChange={update} /></div>
          </section>

          <section className="admin-storage-note">
            <FileJson size={24} />
            <div><strong>Penyimpanan tanpa database</strong><p>Konten disimpan melalui localStorage browser. Gunakan tombol Ekspor untuk membuat cadangan JSON dan Impor untuk memindahkan konten ke browser lain.</p></div>
          </section>
        </div>
      </main>

      {confirmReset && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal"><div className="admin-modal-icon"><AlertTriangle /></div><h3>Reset seluruh konten?</h3><p>Semua perubahan lokal akan diganti dengan konten bawaan. Tindakan ini tidak dapat dibatalkan kecuali Anda memiliki file ekspor JSON.</p><div><button onClick={() => setConfirmReset(false)}>Batal</button><button className="danger" onClick={doReset}>Ya, Reset Konten</button></div></div>
        </div>
      )}
    </div>
  )
}
