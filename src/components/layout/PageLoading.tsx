
export default function PageLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 bg-[#140d0a] font-mono text-[#d9904b]"
    >
      <div
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-2 border-[#493022] border-t-[#d9904b]"
      />

      <span className="text-xs">
        Carregando...
      </span>
    </div>
  );
}
