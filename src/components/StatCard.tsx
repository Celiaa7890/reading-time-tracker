type Props = {
  title: string;
  value: string;
  hint?: string;
};

export const StatCard = ({ title, value, hint }: Props) => (
  <div className="warm-card p-5 transition-all duration-250 hover:-translate-y-0.5">
    <p className="text-sm text-warmText/70">{title}</p>
    <p className="mt-2 text-2xl font-semibold text-warmPrimary">{value}</p>
    {hint ? <p className="mt-2 text-xs text-warmText/60">{hint}</p> : null}
  </div>
);
