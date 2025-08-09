export default function AdBanner({ slot = '0000000000', format = 'auto', className = '' }) {
  const client = import.meta.env.VITE_ADSENSE_CLIENT || 'ca-pub-xxxxxxxxxxxxxxxx';
  return (
    <div className={className}>
      {/* Placeholder for Google AdSense */}
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
      />
    </div>
  );
}