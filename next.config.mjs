/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  env: {
    api: process.env.API_LOCALE_BASE_URL,
    catelogApi: process.env.API_CATALOG_BASE_URL,
    cartApi: process.env.API_CART_BASE_URL,
    userApi: process.env.API_USER_BASE_URL,
    salesApi: process.env.API_SALES_BASE_URL,
    bookingApi: process.env.API_BOOKING_BASE_URL,
    imageHostProtocol: process.env.IMAGE_HOST_PROTOCOL,
    sparePartCategoryId: process.env.MAIN_SPARE_PART_CATEGORY_ID,
    vehicleCategoryId: process.env.MAIN_VEHICLE_CATEGORY_ID,
    defaultLanguage: process.env.DEFAULT_LANGUAGE,
    defaultCurrency: process.env.DEFAULT_CURRENCY,
    clientId : `${process.env.GOOGLE_CLIENT_ID}`,
  },
};

export default nextConfig;
