declare module "*.scss";
declare module "swiper/css";
declare module "swiper/css/*";
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";
  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
}
