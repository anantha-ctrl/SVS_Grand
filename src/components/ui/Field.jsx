// Floating-label input / textarea with error state.
export default function Field({
  as = 'input',
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  ...props
}) {
  const Tag = as;
  const isTextarea = as === 'textarea';
  return (
    <div className="relative">
      <Tag
        id={id}
        name={id}
        type={isTextarea ? undefined : type}
        value={value}
        onChange={onChange}
        placeholder=" "
        rows={isTextarea ? 5 : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`peer w-full resize-none rounded-2xl border bg-white/[0.03] px-5 pb-3 pt-6 text-white placeholder-transparent outline-none transition-colors duration-300 focus:border-gold/60 focus:bg-white/[0.05] ${
          error ? 'border-red-400/60' : 'border-white/12'
        }`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-4 text-mist/50 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 pl-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
