import AdBanner from '../components/AdBanner';

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Welcome to the Google Advertisable Blog</h1>
      <AdBanner className="my-4" />
      <p className="text-gray-700">Read and write SEO-friendly blog posts with ads support.</p>
    </div>
  );
}