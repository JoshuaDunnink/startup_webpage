import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Hoogbegaafd Potentieel Ontwikkelen: Onderwijsstrategieën",
    paragraph:
      "Ontdek effectieve benaderingen voor het identificeren en ontwikkelen van uitzonderlijke intellectuele capaciteiten bij kinderen door middel van gespecialiseerde onderwijsprogramma's.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "Dr. Sarah Mitchell",
      image: "/images/blog/author-03.png",
      designation: "Onderwijsspecialist",
    },
    tags: ["onderwijs", "hoogbegaafd"],
    publishDate: "2025",
  },
  {
    id: 2,
    title: "Professionele Sportclubs Opbouwen: Een Complete Gids",
    paragraph:
      "Leer hoe sportclubs professionele uitmuntendheid kunnen bereiken door strategische planning, organisatorische ontwikkeling en duurzame groei.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "Marcus Thompson",
      image: "/images/blog/author-02.png",
      designation: "Sportontwikkelingsconsulent",
    },
    tags: ["sport", "professionaliteit"],
    publishDate: "2025",
  },
  {
    id: 3,
    title: "De Toekomst van Intelligentiebeoordeling",
    paragraph:
      "Het verkennen van innovatieve benaderingen voor cognitieve evaluatie en de ontwikkeling van uitgebreide intelligentietestmethodologieën.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "Dr. Elena Rodriguez",
      image: "/images/blog/author-03.png",
      designation: "Beoordelingsspecialist",
    },
    tags: ["beoordeling", "intelligentie"],
    publishDate: "2025",
  },
];
export default blogData;
