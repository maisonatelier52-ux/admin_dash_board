import FooterClient from './FooterClient';
import { publicApi } from '../../../apis/publicApi';

// Server wrapper: fetches the saved footer config so every page rendering
// <Footer /> automatically reflects whatever was saved in /admin/footer-builder.
export default async function Footer(props) {
  const config = await publicApi.getFooter();
  return <FooterClient {...props} config={config} />;
}
