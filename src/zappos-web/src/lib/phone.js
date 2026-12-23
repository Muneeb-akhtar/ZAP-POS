// "0339 0035603" -> "tel:+923390035603", so a phone visitor can call with one tap. A placeholder number gives none.
export const telHref = (phone) => {
  const d = String(phone ?? '').replace(/\D/g, '')
  const local = d.startsWith('92') ? d.slice(2) : d.replace(/^0/, '')
  return local.length === 10 ? `tel:+92${local}` : null
}
