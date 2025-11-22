export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-gray-200/50 bg-white/50 backdrop-blur-sm mt-auto">
      <div className="container-app">
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-700">© {new Date().getFullYear()} FIFA Exam Prep</p>
          <p className="mt-1 text-xs text-gray-500">Your trusted partner for exam success</p>
        </div>
      </div>
    </footer>
  )
}

