import './styles/style.css';
import './styles/responsive.css';
import './styles/article-layouts.css';

export const metadata = {
  title: 'The Capitalism Blog | Global Business & Finance News Today',
  description: 'Global Business & Finance News Today',
};

export default function SiteLayout({ children }) {
  return <>{children}</>;
}
