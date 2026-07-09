import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

// Map nama warna (string) → hex, cocok dengan accent di file JS lama
const accentMap = {
  blue:   '#3B82F6',
  purple: '#8B5CF6',
  pink:   '#EC4899',
  green:  '#22C55E',
  amber:  '#FBBF24',
}

// Map kategori sertifikasi (kolom `type`) → warna aksen. Tabel
// `certifications` tidak punya kolom warna sendiri, jadi diturunkan dari tipe.
const certColorMap = {
  organisasi: '#3B82F6',
  bootcamp: '#8B5CF6',
  achievement: '#EC4899',
  professional: '#FBBF24',
}

// Transform data Supabase → format yang dipakai komponen
function toProjectShape(row) {
  return {
    title: row.title,
    accent: row.accent_color ? accentMap[row.accent_color] : '#3B82F6',
    cats: row.category ?? [],
    badge: {
      id: row.badge_id ?? '',
      en: row.badge_en ?? '',
    },
    desc: {
      id: row.description_id ?? '',
      en: row.description_en ?? '',
    },
    tech: row.tech_stack ?? [],
    link: row.github_url || row.demo_url || '#',
    slug: row.slug,
    image: row.image_url || null,
  }
}

// Transform sertifikasi Supabase → format yang dipakai CertCard/CertModal.
// Tabel `certifications` tidak punya kolom color/image/desc, jadi disintesis
// dari kolom yang ada (type, issuer, related_project).
function toCertShape(row) {
  return {
    title: row.title,
    category: row.type,
    color: certColorMap[row.type] ?? '#FBBF24',
    image: row.credential_url || null,
    desc: {
      id:
        `Diterbitkan oleh ${row.issuer}.` +
        (row.related_project ? ` Bagian dari proyek ${row.related_project}.` : ''),
      en:
        `Issued by ${row.issuer}.` +
        (row.related_project ? ` Part of the ${row.related_project} project.` : ''),
    },
  }
}

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  useEffect(() => {
    async function fetch() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true })

      if (error) setError(error)
      else setProjects((data ?? []).map(toProjectShape))
      setLoading(false)
    }
    fetch()
  }, [])

  return { projects, loading, error }
}

export function useCertifications() {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading]               = useState(true)
  const [error, setError]                   = useState(null)

  useEffect(() => {
    async function fetch() {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('display_order', { ascending: true })

      if (error) setError(error)
      else setCertifications((data ?? []).map(toCertShape))
      setLoading(false)
    }
    fetch()
  }, [])

  return { certifications, loading, error }
}
