import { Menu } from "@/types/menu";

const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "Over Ons",
    path: "/about",
    newTab: false,
  },
  {
    id: 33,
    title: "Blog",
    path: "/blog",
    newTab: false,
  },
  {
    id: 3,
    title: "Ondersteuning",
    path: "/contact",
    newTab: false,
  },
  {
    id: 4,
    title: "Pagina's",
    newTab: false,
    submenu: [
      {
        id: 41,
        title: "Over Pagina",
        path: "/about",
        newTab: false,
      },
      {
        id: 42,
        title: "Contact Pagina",
        path: "/contact",
        newTab: false,
      },
      {
        id: 43,
        title: "Blog Raster Pagina",
        path: "/blog",
        newTab: false,
      },
      {
        id: 44,
        title: "Blog Zijbalk Pagina",
        path: "/blog-sidebar",
        newTab: false,
      },
      {
        id: 45,
        title: "Blog Details Pagina",
        path: "/blog-details",
        newTab: false,
      },
      {
        id: 46,
        title: "Inlog Pagina",
        path: "/signin",
        newTab: false,
      },
      {
        id: 47,
        title: "Registratie Pagina",
        path: "/signup",
        newTab: false,
      },
      {
        id: 48,
        title: "Fout Pagina",
        path: "/error",
        newTab: false,
      },
    ],
  },
];
export default menuData;
