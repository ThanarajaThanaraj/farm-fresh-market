export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-forest-700">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-4 border-forest-100" />
        <div className="absolute inset-0 rounded-full border-4 border-forest-600 border-t-transparent animate-spin" />
      </div>
      <p className="font-body text-sm text-forest-700/80">{label}</p>
    </div>
  );
}
