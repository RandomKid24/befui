import { m } from '../meta';

export default [
  m('order-tracker', 'Order tracker', 'Commerce', 'Delivery progress as steps joined by a line that fills up to the current one. Horizontal on wide screens, vertical on phones.', { requires: ['icons'], keywords: ['shipping', 'delivery', 'status', 'progress', 'ecommerce', 'tracking', 'steps', 'timeline'] }),
  m('pricing-comparison', 'Pricing comparison', 'Commerce', 'The feature grid under a pricing page: plans across the top, features down the side, checks and short text in the cells.', { requires: ['icons'], keywords: ['pricing', 'plans', 'compare', 'features', 'table', 'saas'] }),
  m('rating-breakdown', 'Rating breakdown', 'Commerce', 'Review summary: big average, stars and a bar per star level. Rows can act as filters. Bars fill in on scroll.', { requires: ['charts', 'icons'], keywords: ['reviews', 'stars', 'feedback', 'product', 'app store', 'animated', 'histogram', 'ratings'] }),
  m('credit-card', 'Credit card', 'Commerce', 'Payment card preview that flips in 3D to show the CVV. Formats as the user types, guesses Visa, Mastercard, AmEx or RuPay, and can mask the number.', { keywords: ['payment', 'checkout', 'card', 'wallet', 'billing', 'flip', '3d', 'animated', 'debit'] }),
  m('pricing-card', 'Pricing card', 'Commerce', 'Plan card whose price counts to the new value. The highlighted plan gets a travelling border beam.', { requires: ['icons', 'badge', 'border-beam', 'button', 'number-ticker'], keywords: ['plan', 'subscription', 'marketing', 'tier', 'billing'] }),
  m('testimonial-card', 'Testimonial card', 'Commerce', 'Customer quote with avatar, role and optional star rating.', { requires: ['avatar', 'icons'], keywords: ['review', 'quote', 'social proof', 'customer'] }),
  m('product-card', 'Product card', 'Commerce', 'Product tile with image, rating, price with strike-through, discount tag, wishlist heart and Add button. Also exports Price.', { requires: ['button', 'icons', 'rating'], keywords: ['ecommerce', 'shop', 'store', 'price', 'wishlist', 'catalog', 'cart'] }),
  m('coupon-input', 'Coupon input', 'Commerce', 'Promo code field with async validation, an error message and a removable applied chip.', { requires: ['button', 'icons', 'input'], keywords: ['promo', 'discount', 'voucher', 'code', 'checkout'] }),
  m('order-summary', 'Order summary', 'Commerce', 'Cart lines with subtotal, discount, shipping, tax and total computed for you. Slots for a coupon field and a checkout button.', { keywords: ['cart', 'checkout', 'invoice', 'totals', 'receipt', 'ecommerce'] }),
];
