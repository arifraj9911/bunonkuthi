import logoImg from "@/assets/images/logo.png";
import heroImg from "@/assets/images/hero.jpg";
import categoryJamdani from "@/assets/images/category_jamdani.jpg";
import categorySilk from "@/assets/images/category_silk.jpg";
import categoryMuslin from "@/assets/images/category_muslin.jpg";
import categoryCotton from "@/assets/images/category_cotton.jpg";
import offerJamdani from "@/assets/images/offer_jamdani.jpg";
import offerSilk from "@/assets/images/offer_silk.jpg";
import offerCotton from "@/assets/images/offer_cotton.jpg";
import productIvory from "@/assets/images/product_ivory.jpg";
import productPurple from "@/assets/images/product_purple.jpg";
import productTeal from "@/assets/images/product_teal.jpg";
import productEarthy from "@/assets/images/product_earthy.jpg";
import bridalBanner from "@/assets/images/bridal_banner.jpg";

export const siteData = {
  logo: logoImg,
  hero: heroImg,
  bridalBanner: bridalBanner,
};

export const valueProps = [
  {
    icon: "local_shipping",
    title: "Fast Delivery",
    desc: "Across Bangladesh",
  },
  {
    icon: "lock",
    title: "Secure Payment",
    desc: "100% safe transactions",
  },
  {
    icon: "workspace_premium",
    title: "Premium Quality",
    desc: "Authentic materials",
  },
  {
    icon: "handyman",
    title: "Artisan Crafted",
    desc: "Handwoven with care",
  },
];

export const categories = [
  {
    name: "Jamdani",
    image: categoryJamdani,
    link: "#",
  },
  {
    name: "Pure Silk",
    image: categorySilk,
    link: "#",
  },
  {
    name: "Muslin",
    image: categoryMuslin,
    link: "#",
  },
  {
    name: "Bengal Cotton",
    image: categoryCotton,
    link: "#",
  },
];

export const offers = [
  {
    tag: "Limited Time",
    category: "Jamdani",
    title: "Midnight Blue Zari",
    price: "BDT 12,500",
    oldPrice: "BDT 15,000",
    image: offerJamdani,
    link: "#",
  },
  {
    tag: "-20% OFF",
    category: "Pure Silk",
    title: "Crimson Bridal Silk",
    price: "BDT 28,000",
    oldPrice: "BDT 35,000",
    image: offerSilk,
    link: "#",
  },
  {
    tag: "Special Deal",
    category: "Cotton",
    title: "Pastel Summer Weave",
    price: "BDT 4,500",
    oldPrice: "BDT 5,500",
    image: offerCotton,
    link: "#",
  },
];

export const products = [
  {
    category: "Muslin",
    title: "Ivory Gold Threadwork",
    price: "BDT 18,500",
    image: productIvory,
    link: "#",
    isNew: false,
  },
  {
    category: "Pure Silk",
    title: "Royal Purple Heritage",
    price: "BDT 32,000",
    image: productPurple,
    link: "#",
    isNew: false,
  },
  {
    category: "Jamdani",
    title: "Teal Floral Weave",
    price: "BDT 14,000",
    image: productTeal,
    link: "#",
    isNew: true,
  },
  {
    category: "Cotton",
    title: "Earthy Handloom Classic",
    price: "BDT 5,200",
    image: productEarthy,
    link: "#",
    isNew: false,
  },
];

export const testimonials = [
  {
    text: `"The Jamdani I purchased is an absolute masterpiece. The craftsmanship is evident in every weave, and it feels incredibly luxurious to drape."`,
    initials: "SR",
    name: "Sadia Rahman",
    location: "Dhaka, BD",
    rating: 5,
    bgColor: "bg-primary-container",
    textColor: "text-on-primary-container",
  },
  {
    text: `"Wore the pure silk saree for my anniversary and received endless compliments. The rich color and perfect fall make it my favorite piece."`,
    initials: "FA",
    name: "Farah Ahmed",
    location: "London, UK",
    rating: 5,
    bgColor: "bg-secondary-container",
    textColor: "text-on-secondary-container",
  },
  {
    text: `"Excellent customer service and prompt delivery. The cotton saree is so breathable and perfect for daily wear while maintaining elegance."`,
    initials: "NH",
    name: "Nusrat Haque",
    location: "Sylhet, BD",
    rating: 4.5,
    bgColor: "bg-tertiary-container",
    textColor: "text-on-tertiary-container",
  },
];
