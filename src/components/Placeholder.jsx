export default function Placeholder({ children, small }) {
  return (
    <span className={`rounded-sm border border-dashed border-signal-warn px-1.5 py-1 font-mono leading-none text-signal-warn ${small ? "text-[14px]" : "text-[13px]"}`}>
      {children}
    </span>
  );
}
