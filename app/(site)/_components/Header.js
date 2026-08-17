import HeaderClient from './HeaderClient';
import { publicApi } from '../../../apis/publicApi';

// Server wrapper: fetches the saved header config so every page that
// renders <Header /> automatically reflects whatever was saved in
// /admin/header-builder, without each page having to fetch it itself.
export default async function Header(props) {
  const config = await publicApi.getHeader();
  return <HeaderClient {...props} config={config} />;
}
