export default function Modal({ open, onClose, title, children, actions }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative card w-full max-w-lg mx-auto">
        <div className="card-body">
          {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
          <div className="mb-4">{children}</div>
          {actions && <div className="flex items-center justify-end gap-2">{actions}</div>}
        </div>
      </div>
    </div>
  )
}

