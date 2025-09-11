import { Row } from "react-bootstrap";
import PageMetaData from "@/components/PageTitle";
import { SliderImagesProvider } from "@/context/useSliderImagesContext";
import SliderImagesApp from "../slider-images/components/sliderImagesApp";

const SliderImagesPage = () => {
  return (
    <>
      <PageMetaData title="Slider Images" />
      <Row className="g-1">
        <SliderImagesProvider>
          <SliderImagesApp />
        </SliderImagesProvider>
      </Row>
    </>
  );
};

export default SliderImagesPage;
