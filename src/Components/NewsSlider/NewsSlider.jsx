import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./NewsSlider.css";
import Slide from "../Slide/Slide";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Custom Next Arrow
const NextArrow = ({ onClick }) => {
  return (
    <div className="custom-arrow next-arrow" onClick={onClick}>
      <FiChevronRight size={22} />
    </div>
  );
};

// Custom Prev Arrow
const PrevArrow = ({ onClick }) => {
  return (
    <div className="custom-arrow prev-arrow" onClick={onClick}>
      <FiChevronLeft size={22} />
    </div>
  );
};

const NewsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1175,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 810,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="news-slider-container">
      <h2>
        Fikirlərinizlə Gələcəyi
        <br /> Formalaşdırın!
      </h2>

      <div className="sliders">
        <Slider {...settings}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="part-slider">
              <Slide />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default NewsSlider;
