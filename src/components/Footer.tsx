export default function Footer() {
  return (
    <footer className="mt-auto flex items-center justify-between bg-linear-to-r from-gray-800 to-gray-600 px-10 py-4 text-white">
      <span className="text-center">
        © {new Date().getFullYear()} My App. All rights reserved.
      </span>
      <span className="text-center text-gray-300">
        Designed with ❤️ from Thiago Barbosa
      </span>
    </footer>
  );
}
