import heroImage from "./assets/hero.svg";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nec
            lorem consequat sapien imperdiet maximus. Nulla vitae tincidunt dui.
            Nunc a pellentesque nibh. Suspendisse sodales fringilla neque, quis
            consectetur neque ultricies in. Maecenas consequat vel velit
            vulputate auctor. Nam est neque, aliquet nec dui at, tempus semper
            justo.
          </p>
        </div>
        <div className="img-container">
          <img src={heroImage} alt="hero image" className="img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
