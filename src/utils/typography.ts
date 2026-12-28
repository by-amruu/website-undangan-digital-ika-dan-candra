export interface BoundNameParts {
  leading: string
  boundTail: string
}

/**
 * Mengikat kata terakhir dari nama lengkap dengan gelar akademik menggunakan non-breaking space (\u00A0)
 * agar gelar (mis. "S. Pd", "S. Sn") tidak pernah terpisah sendiri di baris baru atau terbelah.
 */
export function splitNameWithTitle(fullName?: string, title?: string): BoundNameParts {
  const cleanName = (fullName ?? '').trim()
  const cleanTitle = (title ?? '').trim().replace(/\s+/g, '\u00A0')

  if (!cleanName) {
    return { leading: '', boundTail: cleanTitle }
  }

  const words = cleanName.split(/\s+/)
  const lastWord = words.pop() ?? ''
  const leading = words.join(' ')

  if (!cleanTitle) {
    return { leading, boundTail: lastWord }
  }

  return {
    leading,
    boundTail: `${lastWord},\u00A0${cleanTitle}`,
  }
}

/**
 * Memisahkan string nama penerima yang mengandung koma + gelar (mis. "Ika Berliana Fauziah, S. Pd")
 * menjadi bagian awal dan ekor terikat ("Fauziah,\u00A0S.\u00A0Pd").
 */
export function splitRecipientNameWithTitle(rawName?: string): BoundNameParts {
  const clean = (rawName ?? '').trim()
  if (!clean) {
    return { leading: '', boundTail: '' }
  }

  const commaIndex = clean.indexOf(',')
  if (commaIndex === -1) {
    return splitNameWithTitle(clean)
  }

  const namePart = clean.slice(0, commaIndex).trim()
  const titlePart = clean.slice(commaIndex + 1).trim()
  return splitNameWithTitle(namePart, titlePart)
}

/**
 * Merapikan pemenggalan teks bahasa Indonesia agar label singkat, gelar, alamat RT/RW,
 * dan rentang jam + zona waktu tidak terpotong aneh saat layar dikecilkan/diperbesar.
 */
export function formatIndonesianTypography(text?: string): string {
  if (!text) return ''

  return text
    .trim()
    // Ikat rentang jam & zona waktu: "08.00 – 09.00 WIB" / "08.00 - 09.00 WIB"
    .replace(
      /(\d{1,2}\.\d{2})\s*([-–—])\s*(\d{1,2}\.\d{2})\s*(WIB|WITA|WIT)\b/g,
      '$1\u00A0$2\u00A0$3\u00A0$4',
    )
    // Ikat "RT 004 RW 007"
    .replace(/\bRT\s+(\d+)\s+RW\s+(\d+)\b/g, 'RT\u00A0$1\u00A0RW\u00A0$2')
    // Ikat "Dk. Klapagada", "Dk. Batan", "Ds. ..."
    .replace(/\b(Dk\.|Ds\.|Jl\.)\s+(\S+)/g, '$1\u00A0$2')
    // Ikat "Bapak Sudarmanto", "Ibu Iswantini" (minimal kata pertama nama)
    .replace(/\b(Bapak|Ibu)\s+(\S+)/g, '$1\u00A0$2')
    // Ikat gelar "S. Pd", "S. Sn", dll. jika muncul di dalam paragraf
    .replace(/\b(S\.)\s+(Pd|Sn|Kom|Si|H|E|T|Ked|Psi)\b/g, '$1\u00A0$2')
}
