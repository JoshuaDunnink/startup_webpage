import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Ons | talent2empower - Ontwikkeling voor Kinderen en Sportclubs",
  description: "Leer meer over talent2empower, een Nederlandse organisatie gespecialiseerd in onderwijs voor hoogbegaafde kinderen en professionele ontwikkeling van sportclubs.",
  // other metadata
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Over Ons"
        description="Ontdek meer over talent2empower, een organisatie die zich inzet voor de ontwikkeling van hoogbegaafde kinderen en de professionele groei van sportclubs in Nederland."
      />
      <AboutSectionOne />
      <AboutSectionTwo />
    </>
  );
};

export default AboutPage;
