export default function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-organic border border-wheat-300/60 bg-wheat-100/60 px-6 py-10 text-center">
      <p className="font-body text-sm text-bark/80">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-forest-800 px-5 py-2 text-sm font-semibold text-cream transition hover:bg-forest-700"
        >
          Try again
        </button>
      )}
    </div>
  );
}
