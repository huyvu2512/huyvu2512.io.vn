export interface SocialItem {
  id: string;
  name: string;
  handle: string;
  url: string;
  tag: string;
  copyValue?: string;
  icon?: string;
  iconType?: 'facebook' | 'instagram' | 'tiktok' | 'telegram' | 'steam' | 'zalo' | 'discord' | 'locket' | 'bump' | 'web' | 'trending' | 'heart' | 'code';
  previewImage?: string;
  category?: 'website' | 'social' | 'other';
}

// 4 Mạng xã hội hiển thị ở Footer Trang 1 (cân xứng với 4 website bên phải)
export const socialNetworks: SocialItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Huy Vũ (huyvu2512)',
    url: 'https://facebook.com/huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/facebook.webp',
    category: 'social',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: 'Huy Vũ (huyvu_2512)',
    url: 'https://instagram.com/huyvu_2512',
    tag: 'Truy cập',
    icon: '/icons/instagram.webp',
    category: 'social',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: 'Huy Vũ (@huyvu2512)',
    url: 'https://www.tiktok.com/@huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/tiktok.webp',
    category: 'social',
  },
  {
    id: 'locket',
    name: 'Locket',
    handle: 'Huy Vũ (huyvu_2512)',
    url: 'https://locket.cam/huyvu_2512',
    tag: 'Truy cập',
    icon: '/icons/locket.webp',
    category: 'social',
  },
];

// Danh sách đầy đủ 10 Mạng xã hội cho Trang 2 (Showcase link pills dạng Beacons)
export const allSocialNetworks: SocialItem[] = [
  {
    id: 'locket',
    name: 'Locket',
    handle: 'Huy Vũ (huyvu_2512)',
    url: 'https://locket.cam/huyvu_2512',
    tag: 'Truy cập',
    icon: '/icons/locket.webp',
    category: 'social',
  },
  {
    id: 'bump',
    name: 'Bump',
    handle: 'Vũ Quang Huy',
    url: 'https://bumpmaps.com/i/j5K1tB2i1Kh8',
    tag: 'Truy cập',
    icon: '/icons/bump.webp',
    category: 'social',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Huy Vũ (huyvu2512)',
    url: 'https://facebook.com/huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/facebook.webp',
    category: 'social',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: 'Huy Vũ (huyvu_2512)',
    url: 'https://www.instagram.com/huyvu_2512',
    tag: 'Truy cập',
    icon: '/icons/instagram.webp',
    category: 'social',
  },
  {
    id: 'zalo',
    name: 'Zalo',
    handle: 'Vũ Quang Huy (0886308216)',
    url: 'https://zalo.me/0886308216',
    tag: 'Truy cập',
    icon: '/icons/zalo.webp',
    category: 'social',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: 'Huy Vũ (@huyvu2512)',
    url: 'https://www.tiktok.com/@huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/tiktok.webp',
    category: 'social',
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: 'Huy Vũ (@huyvu_2512)',
    url: 'https://discord.com/users/757121878904144013',
    tag: 'Truy cập',
    icon: '/icons/discord.webp',
    category: 'social',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: 'Huy Vũ (@huyvu2512)',
    url: 'https://t.me/huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/telegram.webp',
    category: 'social',
  },
  {
    id: 'steam',
    name: 'Steam',
    handle: 'Huy Vũ (@huyvu2512)',
    url: 'https://steamcommunity.com/id/huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/steam.webp',
    category: 'social',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'Huy Vũ (@huyvu2512)',
    url: 'https://github.com/huyvu2512',
    tag: 'Truy cập',
    icon: '/icons/github.webp',
    category: 'social',
  },
];

// Danh sách đầy đủ các Website dự án do Huy Vũ phát triển (Trang 2 Visual Showcase)
export const myWebsites: SocialItem[] = [
  {
    id: 'locket-celebrity',
    name: 'Locket Celebrity',
    handle: 'locket.huyvu2512.io.vn',
    url: 'https://locket.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://locket.huyvu2512.io.vn/celebrity.png',
    previewImage: 'https://locket.huyvu2512.io.vn/banner.png',
    category: 'website',
  },
  {
    id: 'discord-quest',
    name: 'Discord Quest',
    handle: 'discord.huyvu2512.io.vn',
    url: 'https://discord.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://discord.huyvu2512.io.vn/icon-512.png',
    previewImage: 'https://discord.huyvu2512.io.vn/preview.png',
    category: 'website',
  },
  {
    id: 'locket-streak',
    name: 'Locket Streak',
    handle: 'streak.huyvu2512.io.vn',
    url: 'https://streak.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://streak.huyvu2512.io.vn/assets/favicon.png',
    previewImage: 'https://streak.huyvu2512.io.vn/assets/preview.png',
    category: 'website',
  },
  {
    id: 'youtube-customizer',
    name: 'YouTube Customizer',
    handle: 'youtube.huyvu2512.io.vn',
    url: 'https://youtube.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://youtube.huyvu2512.io.vn/icon-512.png',
    previewImage: 'https://youtube.huyvu2512.io.vn/assets/preview.png',
    category: 'website',
  },
  {
    id: 'top-trending',
    name: 'Top Trending',
    handle: 'trending.huyvu2512.io.vn',
    url: 'https://trending.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://trending.huyvu2512.io.vn/assets/favicon.png',
    previewImage: 'https://trending.huyvu2512.io.vn/assets/preview.png',
    category: 'website',
  },
  {
    id: 'cookie-checker',
    name: 'Cookie Checker',
    handle: 'cookie.huyvu2512.io.vn',
    url: 'https://cookie.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://cookie.huyvu2512.io.vn/assets/favicon.png',
    previewImage: 'https://cookie.huyvu2512.io.vn/assets/preview.png',
    category: 'website',
  },
  {
    id: 'block-ads',
    name: 'Block Ads',
    handle: 'blockads.huyvu2512.io.vn',
    url: 'https://blockads.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://blockads.huyvu2512.io.vn/assets/logo.png',
    previewImage: 'https://blockads.huyvu2512.io.vn/assets/preview.png',
    category: 'website',
  },
  {
    id: 'numpad2arrow',
    name: 'Numpad Arrow',
    handle: 'numpad.huyvu2512.io.vn',
    url: 'https://numpad.huyvu2512.io.vn/',
    tag: 'Truy cập',
    icon: 'https://numpad.huyvu2512.io.vn/logo.png',
    previewImage: 'https://numpad.huyvu2512.io.vn/preview.png',
    category: 'website',
  },
];

// Danh sách các dự án khác (Extension, Userscript, Notebook...) hiển thị ở tab "Khác"
export const otherProjects: SocialItem[] = [
  {
    id: 'colab-drive',
    name: 'Colab Drive',
    handle: 'colab.research.google.com',
    url: 'https://colab.research.google.com/github/huyvu2512/colab-drive/blob/main/colab-drive.ipynb',
    tag: 'Truy cập',
    icon: 'https://colab.research.google.com/img/colab_favicon_256px.png',
    previewImage: 'https://raw.githubusercontent.com/huyvu2512/colab-drive/main/assets/preview.png',
    category: 'other',
  },
  {
    id: 'tccn-fco',
    name: 'TCCN FCO',
    handle: 'github.com/huyvu2512/tccn-fco',
    url: 'https://github.com/huyvu2512/tccn-fco',
    tag: 'Truy cập',
    icon: 'https://raw.githubusercontent.com/huyvu2512/tccn-fco/main/assets/logo.png',
    previewImage: 'https://raw.githubusercontent.com/huyvu2512/tccn-fco/main/assets/preview.png',
    category: 'other',
  },
];

// 4 Website dự án hiển thị ở Trang 1 (cân xứng 4 - 4 với Mạng xã hội bên trái)
export const featuredWebsites: SocialItem[] = myWebsites.slice(0, 4);

export const directChats = myWebsites;
