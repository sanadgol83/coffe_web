export const categories = [
  { id: 'all', name: 'همه' },
  { id: 'coffee', name: 'قهوه' },
  { id: 'cold', name: 'سرد' },
  { id: 'tea', name: 'چای' },
  { id: 'dessert', name: 'دسر' },
]

export const menuItems = [
  { id: 'espresso', name: 'اسپرسو', price: 80000, category: 'coffee', description: 'تک شات، قوی و خالص', image: '/images/espresso.jpg' },
  { id: 'americano', name: 'آمریکانو', price: 90000, category: 'coffee', description: 'اسپرسو با آب داغ', image: '/images/americano.jpg' },
  { id: 'latte', name: 'لاته', price: 120000, category: 'coffee', description: 'شیر بخار داده با اسپرسو', image: '/images/latte.jpg' },
  { id: 'cappuccino', name: 'کاپوچینو', price: 120000, category: 'coffee', description: 'فوم شیر و اسپرسو', image: '/images/cappuccino.jpg' },
  { id: 'mocha', name: 'موکا', price: 130000, category: 'coffee', description: 'شکلاتی و کرمی', image: '/images/mocha.jpg' },
  { id: 'iced-latte', name: 'آیس لاته', price: 110000, category: 'cold', description: 'سرد و لطیف', image: '/images/iced-latte.jpg' },
  { id: 'tea', name: 'چای سیاه', price: 50000, category: 'tea', description: 'ساده و خوش‌طعم', image: '/images/tea.jpg' },
  { id: 'cheesecake', name: 'چیزکیک', price: 150000, category: 'dessert', description: 'خامه‌ای و نرم', image: '/images/cheesecake.jpg' },
]

export function formatCurrency(rials) {
  return new Intl.NumberFormat('fa-IR').format(rials) + ' ریال'
}


