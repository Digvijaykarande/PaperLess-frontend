/**
 * Save a processed file straight to the person's device instead of opening Cloudinary's preview page.
 *
 * 1. Fetch the file and save it as a blob with a friendly name (Cloudinary allows cross-origin reads).
 * 2. If that fails for any reason, send the browser to the same URL with Cloudinary's
 *    `fl_attachment` flag, which makes Cloudinary respond with Content-Disposition: attachment.
 */
export function attachmentUrl(url) {
  if (!url.includes("/upload/") || url.includes("fl_attachment")) return url
  return url.replace("/upload/", "/upload/fl_attachment/")
}

export async function downloadFile(url, baseName) {
  const ext = url.split("?")[0].split(".").pop().toLowerCase()
  const filename = /^[a-z0-9]{2,5}$/.test(ext) ? `${baseName}.${ext}` : baseName

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const blob = await res.blob()
    const objectUrl = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = objectUrl
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000)
  } catch {
    window.location.assign(attachmentUrl(url))
  }
}
