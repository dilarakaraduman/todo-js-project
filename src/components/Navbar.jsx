export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold tracking-wide">
          NovaTodo
        </h1>

        <ul className="flex gap-6 text-sm">
          <li className="hover:text-sky-400 cursor-pointer">Tasks</li>
          <li className="hover:text-sky-400 cursor-pointer">Completed</li>
          <li className="hover:text-sky-400 cursor-pointer">About</li>
        </ul>

      </div>
    </nav>
  )
}