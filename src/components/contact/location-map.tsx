type LocationMapProps = {
  title: string;
  embedSrc: string;
};

export function LocationMap({ title, embedSrc }: LocationMapProps) {
  return (
    <iframe
      src={embedSrc}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="h-72 w-full rounded-xl border-0 sm:h-96"
    />
  );
}
