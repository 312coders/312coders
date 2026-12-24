import emmeline from "../assets/crew/emmeline.webp";
import emmelinePixel from "../assets/crew/emmeline-pixel.png";
import michael from "../assets/crew/michael.webp";
import michaelPixel from "../assets/crew/michael-pixel.png";
import zach from "../assets/crew/zach.webp";
import zachPixel from "../assets/crew/zach-pixel.png";
import kevin from "../assets/crew/kevin.webp";
import kevinPixel from "../assets/crew/kevin-pixel.png";
import maaya from "../assets/crew/maaya.webp";
import maayaPixel from "../assets/crew/maaya-pixel.png";
import sergen from "../assets/crew/sergen.webp";
import sergenPixel from "../assets/crew/sergen-pixel.png";

type Person = { name: string; url: string; photo?: string; pixel?: string };

export const crew: Person[] = [
  { name: "Michael Jaurigue", photo: michael, pixel: michaelPixel, url: "https://github.com/Michaeljaurigue" },
  { name: "Emmeline Ocampo", photo: emmeline, pixel: emmelinePixel, url: "https://github.com/EmmeRox" },
  { name: "Kevin Pan", photo: kevin, pixel: kevinPixel, url: "https://github.com/kevinpan47" },
  { name: "Maaya Yamauchi", photo: maaya, pixel: maayaPixel, url: "https://github.com/mayamauchi" },
  { name: "Zach Holloway", photo: zach, pixel: zachPixel, url: "https://github.com/zachhollow" },
  { name: "Sergen Demir", photo: sergen, pixel: sergenPixel, url: "https://www.linkedin.com/in/sergendemir/" },
];
