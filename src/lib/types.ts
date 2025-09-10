export type MenuItem = {
  menuId: string;
  title: string;
  menuUrl: string;
};

export type ThemeData = {
  title?: string;
  themeId: string;
  channelId: string;
  themeName: string;
  type: string;
  sortOrder: number;
  footerLinks: FooterLink[];
  status: string;
  page: number;
  size: number;
  locale: string;
};

export type FeaturedProps = {
  themeData: ThemeData;
};

type ThemeKeyValue = {
  key: string;
  value: string;
  footerValueId: string;
};

export type FooterLink = {
  imagePath: string[];
  footerId: string;
  column: number;
  sort: string;
  title: string;
  limit: number;
  categoryId: string;
  keyValue: ThemeKeyValue[];
  icon?: string;
  url: string;
  key: string;
};

type ProductAttribute = {
  attributeCode: string;
  attributeValue: string;
};

type ProductDto = {
  productId: string;
  name: string;
  price: number;
  productHighestPrice: number;
  sku: string;
  urlKey?: string;
  vendorId: string;
  productType: string;
  attributeFamilyId: string;
  channelId: string;
  inventorySourceId: string;
  locale: string;
  productQty: number;
  isNew?: boolean;
  status: string;
  parentId?: string;
  productImageUrl?: string[];
  categoryId: string[];
  productAttribute: ProductAttribute[];
  description: string;
  shortDescription?: string;
  weight: number;
  isGuestCheckOut: boolean;
  totalReviewCount: number;
  averageRating: number;
  noAddToCart?: boolean;
  wishlist: boolean;
};

type RootObject = {
  themeId: string;
  channelId: string;
  themeName: string;
  type: string;
  sortOrder: number;
  footerLinks: FooterLink[];
  status: string;
  page: number;
  size: number;
  locale: string;
  productDtoList: ProductDto[];
};

export type FeaturedProductsResponse = {
  themeData: RootObject;
  baseCurrencyCode: string;
};

export type HomePromoProps = {
  themeData?: {
    footerLinks?: HomePromoItem[];
  };
};

export type HomePromoItem = {
  footerId: string;
  column: number;
  title: string;
  value: string;
  icon: string;
};

export type HomeShopProps = {
  themeData?: {
    footerLinks?: HomeShopItem[];
  };
};

export type HomeShopItem = {
  themeFooterName: string;
  footerId: string;
  column: number;
  title: string;
  value: string;
  icon: string;
  imagePath: string[];
};
// address
export type BillingAddressProps = {
  customerName?: string;
  address?: string;
  phone?: string;
  email?: string;
};

//filterContent in Product listing page
type AttributeOptionListType = {
  attributeOptionTransId: string;
  adminName: string;
  locale: string;
};

type AttributeOptionType = {
  attributeOptionId: string;
  label: string;
  swatchValue: string | null;
  position: string;
  attributeOptionList: AttributeOptionListType[];
  attributeMapping: any; // or a more specific type if known
};
export type FilterContentProps = {
  selectedFilters: Record<string, { label: string; displayLabel: string }[]>;
  setSelectedFilters: React.Dispatch<
    React.SetStateAction<
      Record<string, { label: string; displayLabel: string }[]>
    >
  >;
  onFilterChange: (
    attributeCode: string,
    value: string,
    displayLabel: string,
    checked: boolean
  ) => void;
  subCategories: {
    totalNoOfProduct: string;
    categoryId: string;
    name: string;
  }[];
  attributes: {
    attributeCode: string;
    adminName: string;
    attributeOption: AttributeOptionType[];
  }[];
};
//Order Summary page

export interface OrderItem {
  id: string;
  name: string;
  size: string;
  price: number;
  image: string;
}

//product Card page
export interface Product {
  productId: string;
  name: string;
  price: number;
  originalPrice?: number;
  sku: string;
  urlKey: string;
  vendorId: string;
  productType: string;
  attributeFamilyId: string;
  productHighestPrice: number;
  channelId: string;
  inventorySourceId: string;
  locale: string;
  productQty: number;
  isNew?: boolean;
  status: string;
  productImageUrl: string[]; // array of URLs
  categoryId: string[];
  productAttribute: ProductAttribute[];
  description: string;
  weight: number;
  isGuestCheckOut: boolean;
  totalReviewCount: number;
  averageRating: number;
  noAddToCart: boolean;
  wishlist: boolean;

  // Optional mapped fields for easier display
  brand?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  specialPrice?: number;
}
export type ProductCardProps = {
  product: Product;
  label?: string; // Optional label prop for additional text
};

//VariantSelector
type Variant = {
  isDefault?: boolean;
  productAttribute: ProductAttribute[];
};

type SelectedVariants = {
  [attributeCode: string]: string;
};

export type VariantSelectorProps = {
  variants: Variant[];
  setSelectedVariants: React.Dispatch<React.SetStateAction<SelectedVariants>>;
  selectedVariants: SelectedVariants;
};

export type Review = {
  reviewId?: string;
  title: string;
  rating: number;
  comment: string;
  status?: string;
  userId: string;
  name?: string;
  productId: string;
  createdDate?: string;
  userProfilePic?: string;
  locale: string;
  userName?: string;
  orderDate?: string;
  sellerName?: string;
  orderId: string;
};

//profile
export type UserAddress = {
  addressCode?: string;
  addressId: string;
  companyName: string;
  firstName: string;
  lastName: string;
  emailId: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  country: string;
  state: string;
  zipCode: string;
  phoneNo: string;
  addressType: "HOME" | "OFFICE" | "SHOP" | "OTHERS" | string;
  fromTime: string;
  toTime: string;
  isDefault: boolean;
  countryCode: string;
  stateCode: string;
  userId: string;
};
/**payment method  */
export type PaymentMethod = {
  paymentMethod: string;
  paymentMethodCode: string;
};

export interface PaymentOptionsProps {
  paymentMethods: PaymentMethod[];
}

export interface PriceCardProps {
  selectedPage: string;
  handleSaveOrder: () => void;
}
type ProductType = "SIMPLE" | "CONFIGURABLE" | "BUNDLE" | "GROUPED";

export interface CartItem {
  productId: string;
  urlKey: string;
  vendorShopName: string;
  sku: string;
  price: number;
  taxAmount: number;
  totalAmount: number;
  productName: string;
  productImageUrl: string;
  quantity: number;
  productQty: number;
  type: ProductType;
  isGuestCheckOut: boolean;
  reserveQty?: number;
  promotionDiscountAmount?: number;
  productType: ProductType;
}
export interface ShippingAddress extends UserAddress {
  addressCode: "Shipping";
}

export interface BillingAddress extends UserAddress {
  addressCode: "Billing";
}

interface PaymentMethodDetails {
  paymentMethod?: string;
  paymentMethodCode?: string;
}

export interface CartDetails {
  cartItems: CartItem[];
  taxTotal: number;
  [key: string]: any;
}

export interface OrderRequest extends Omit<CartDetails, "cartItems"> {
  shippingTo: string;
  billingTo: string;
  address: Array<UserAddress>;
  orderItems: CartItem[];
  totalTax: number;
  shippingMethod: string;
  shippingMethodCode?: string;
  orderCurrencyCode?: string;
  paymentMethod: PaymentMethodDetails;
}

export interface Blog {
  blogId: string;
  title: string;
  description: string;
  shortDescription: string;
  slug: string;
  thumbnailImage: string;
  bannerImage: string;
  status: boolean;
  isFeatured: boolean;
  publishedAt: string; // ISO date string
  metaTitle: string;
  locale: string;
  metaKeywords: string[];
}
