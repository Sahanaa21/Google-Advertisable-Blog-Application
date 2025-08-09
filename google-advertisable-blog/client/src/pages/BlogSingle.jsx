import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import api from '../api/client';
import AdBanner from '../components/AdBanner';

export default function BlogSingle() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/posts/${id}`);
      setPost(data.post);
    })();
  }, [id]);

  if (!post) return <div>Loading...</div>;

  const description = (post.content || '').replace(/<[^>]+>/g, '').slice(0, 150);

  return (
    <div className="space-y-4">
      <Helmet>
        <title>{post.title} | Ad Blog</title>
        <meta name="description" content={description} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          author: post.author?.name,
          datePublished: post.createdAt,
        })}</script>
      </Helmet>
      <h1 className="text-2xl font-semibold">{post.title}</h1>
      <AdBanner className="my-2" />
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
}