import type { en } from './en';

export const th: typeof en = {
  products: 'สินค้า',
  favorites: 'รายการโปรด',
  detail: 'รายละเอียดสินค้า',
  loading: 'กำลังโหลดสินค้า…',
  loadError: 'โหลดรายการสินค้าไม่สำเร็จ',
  refreshError: 'รีเฟรชรายการสินค้าไม่สำเร็จ',
  retry: 'ลองอีกครั้ง',
  filter: 'กรอง',
  sort: 'เรียงลำดับ',
  categoryFilter: 'กรองตามหมวดหมู่',
  allCategories: 'ทุกหมวดหมู่',
  close: 'ปิด',
  noMatches: 'ไม่มีสินค้าในหมวดหมู่นี้',
  clearFilter: 'ล้างตัวกรอง',
  filterAction: label => `กรองตามหมวดหมู่: ${label}`,
  sortAction: label => `เรียงลำดับสินค้า: ${label}`,
  sortOptions: {
    default: 'ตามลำดับเดิม',
    priceAscending: 'ราคาต่ำไปสูง',
    priceDescending: 'ราคาสูงไปต่ำ',
    nameAscending: 'ชื่อตามตัวอักษร',
  },
  emptyProducts: 'ไม่มีสินค้าให้แสดง',
  emptyFavorites: 'ยังไม่มีรายการโปรด',
  emptyFavoritesHint: 'เพิ่มสินค้าเป็นรายการโปรดเพื่อกลับมาดูภายหลัง',
  openImage: title => `เปิดรูป ${title} แบบเต็มหน้าจอ`,
  closeImage: 'ปิดรูป',
  imageUnavailable: 'แสดงรูปภาพไม่ได้',
  description: 'คำอธิบาย',
  addFavorite: 'เพิ่มในรายการโปรด',
  removeFavorite: 'นำออกจากรายการโปรด',
  removeProduct: title => `นำ ${title} ออกจากรายการโปรด`,
  openProduct: (title, price) => `${title} ราคา ${price}`,
};

export const thCategories = new Map([
  ['electronics', 'อิเล็กทรอนิกส์'],
  ['jewelery', 'เครื่องประดับ'],
  ["men's clothing", 'เสื้อผ้าผู้ชาย'],
  ["women's clothing", 'เสื้อผ้าผู้หญิง'],
]);
