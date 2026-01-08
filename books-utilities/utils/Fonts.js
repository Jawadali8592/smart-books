// import { Inter, Montserrat, Poppins } from "next/font/google";
import localFont from "next/font/local";

export const inter = localFont({
  // subsets: ["latin"],
  // weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  src: [
    {
      path: "../app/fonts/inter/Inter-VariableFont_opsz,wght.ttf",
      style: "normal",
    },
  ],
  variable: "--font-inter",
});
export const poppins = localFont({
  // weight: [
  //   "400",
  //   "600",
  //   "700",
  //   "300",
  //   "500",
  //   "100",
  //   "200",
  //   "300",
  //   "800",
  //   "900",
  // ],
  subsets: ["latin"],
  src: [
    {
      path: "../app/fonts/poppins/Poppins-ExtraLight.ttf",
      weight: "200",
      style: "x-light",
    },
    {
      path: "../app/fonts/poppins/Poppins-Light.ttf",
      weight: "300",
      style: "light",
    },
    {
      path: "../app/fonts/poppins/Poppins-Medium.ttf",
      weight: "400",
      style: "medium",
    },
    {
      path: "../app/fonts/poppins/Poppins-SemiBold.ttf",
      weight: "500",
      style: "semi-bold",
    },
    {
      path: "../app/fonts/poppins/Poppins-SemiBold.ttf",
      weight: "600",
      style: "semi-bold",
    },
    {
      path: "../app/fonts/poppins/Poppins-Bold.ttf",
      weight: "700",
      style: "bold",
    },
  ],
  variable: "--font-poppins",
});
export const montserrat = localFont({
  // weight: [
  //   "400",
  //   "600",
  //   "700",
  //   "300",
  //   "500",
  //   "100",
  //   "200",
  //   "300",
  //   "800",
  //   "900",
  // ],
  // subsets: ["latin"],
  src: [
    {
      path: "../app/fonts/montesserat/Montserrat-VariableFont_wght.ttf",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
});
export const helvetica = localFont({
  src: [
    {
      path: "../app/fonts/helvetica/helvetica-300.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../app/fonts/helvetica/helvetica-400.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/helvetica/helvetica-600.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../app/fonts/helvetica/helvetica-700.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-helvatica",
});
