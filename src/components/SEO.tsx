/* eslint-disable react-refresh/only-export-components */
import { Helmet } from 'react-helmet-async';

export const SITE_NAME = import.meta.env.VITE_SITE_NAME || 'Grupo Ambiental Sur';
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://www.grupoambientalsur.com.ar';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, path = '/', image = DEFAULT_IMAGE }) => {
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{`${title} | ${SITE_NAME}`}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${title} | ${SITE_NAME}`} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={`${title} | ${SITE_NAME}`} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEO;
