import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import heroImage from "../assets/hero-car-rental.png";
import suvImage from "../assets/gallery-suv.png";
import hatchbackImage from "../assets/gallery-hatchback.png";
import sedanImage from "../assets/gallery-sedan.png";
import pickupImage from "../assets/gallery-pickup.png";
import tharBlackImage from "../assets/car-thar-black.png";
import ertigaWhiteImage from "../assets/car-ertiga-white.png";
import ertigaSilverImage from "../assets/car-ertiga-silver.png";
import innovaCrystaImage from "../assets/car-innova-crysta.png";
import i20GrandImage from "../assets/car-i20-grand.png";
import vernaNewImage from "../assets/car-verna-new.png";
import balenoImage from "../assets/car-baleno.png";

const phoneHref = "tel:+919313035553";
const mapsHref =
  "https://www.google.com/maps/search/?api=1&query=Drive%20Plus%20Self%20Drive%20Car%20Rental%20Bakrol%20Square%20Anand%20Gujarat";

const services = [
  {
    title: "Daily rentals",
    text: "Cars for local errands, family work, events, and weekend plans.",
  },
  {
    title: "Monthly rentals",
    text: "Flexible longer plans for personal, student, and business use.",
  },
  {
    title: "Outstation trips",
    text: "Self-drive cars for comfortable routes from Anand and nearby areas.",
  },
  {
    title: "Car leasing",
    text: "Practical leasing support when you need a car for longer use.",
  },
];

const photos = [
  {
    title: "SUV cars",
    category: "SUV",
    image: suvImage,
    meta: "Spacious cars for family trips and outstation drives",
  },
  {
    title: "Hatchback cars",
    category: "Hatchback",
    image: hatchbackImage,
    meta: "Easy city driving with affordable daily rental options",
  },
  {
    title: "Sedan cars",
    category: "Sedan",
    image: sedanImage,
    meta: "Comfort-focused rentals for city and highway travel",
  },
  {
    title: "Pickup and handover",
    category: "Service",
    image: pickupImage,
    meta: "Clean cars prepared for smooth self-drive handover",
  },
];

const reviews = [
  "My experience is very good service and nice Scorpio car is very good condition.",
  "Very awesome car and the owner's behaviour is also so nice. Rates are reasonable.",
  "Car condition is good so as behavior of the owner.",
];

const bannerSlides = [
  {
    label: "Review highlight",
    title: "4.8 rated service from 79 Google reviews",
    text: "Customers mention clean cars, good condition, helpful behavior, and smooth handover.",
  },
  {
    label: "Current offer",
    title: "Flexible daily and monthly rental plans",
    text: "Call now to check available cars, rent, deposit, and pickup timing.",
  },
  {
    label: "Popular choice",
    title: "SUV, MPV, sedan, and hatchback options",
    text: "Choose Thar, Ertiga, Innova Crysta, I20 Grand, Verna, Baleno, and more.",
  },
];

const cars = [
  {
    name: "Thar Black",
    type: "SUV",
    image: tharBlackImage,
    seats: "4 seats",
    note: "Bold SUV look for premium self-drive trips.",
  },
  {
    name: "Ertiga White",
    type: "MPV",
    image: ertigaWhiteImage,
    seats: "7 seats",
    note: "Family-friendly MPV for local and outstation travel.",
  },
  {
    name: "Ertiga Silver",
    type: "MPV",
    image: ertigaSilverImage,
    seats: "7 seats",
    note: "Clean, spacious option for group travel.",
  },
  {
    name: "Innova Crysta",
    type: "Premium MPV",
    image: innovaCrystaImage,
    seats: "7 seats",
    note: "Comfort-focused car for families and longer routes.",
  },
  {
    name: "Hyundai I20 Grand",
    type: "Hatchback",
    image: i20GrandImage,
    seats: "5 seats",
    note: "Compact, easy-to-drive car for city use.",
  },
  {
    name: "Verna New Model",
    type: "Sedan",
    image: vernaNewImage,
    seats: "5 seats",
    note: "Modern sedan look for comfortable daily and highway drives.",
  },
  {
    name: "Baleno",
    type: "Hatchback",
    image: balenoImage,
    seats: "5 seats",
    note: "Premium hatchback for practical, affordable rentals.",
  },
];

const galleryAngles = [
  { label: "Front view", x: "0%", y: "0%" },
  { label: "Side view", x: "50%", y: "0%" },
  { label: "Rear view", x: "100%", y: "0%" },
  { label: "Front three-quarter", x: "0%", y: "100%" },
  { label: "Rear three-quarter", x: "50%", y: "100%" },
  { label: "Interior", x: "100%", y: "100%" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCar, setSelectedCar] = useState(null);
  const [selectedAngle, setSelectedAngle] = useState(null);
  const categories = ["All", ...new Set(photos.map((photo) => photo.category))];
  const visiblePhotos = useMemo(() => {
    if (activeCategory === "All") return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % bannerSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!selectedCar) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (selectedAngle) {
          setSelectedAngle(null);
          return;
        }
        setSelectedCar(null);
      }
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCar, selectedAngle]);

  const closeGallery = () => {
    setSelectedAngle(null);
    setSelectedCar(null);
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#overview" aria-label="Drive Plus home">
          <span className="brand-mark">DP</span>
          <span>
            <strong>Drive Plus</strong>
            <small>Self Drive Car Rental</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#overview">Overview</a>
          <a href="#fleet">Cars</a>
          <a href="#photos">Photos</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-call" href={phoneHref}>
          Call Now
        </a>
      </header>

      <main>
        <section className="hero" id="overview">
          <img className="hero-img" src={heroImage} alt="Self-drive rental cars in Anand" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">Car leasing service in Anand</p>
            <h1>Drive Plus Self Drive Car Rental</h1>
            <p>
              Clean, well-maintained cars with transparent pricing, flexible
              rental plans, and smooth local support near Bakrol Square, Anand.
            </p>
            <div className="rating-card" aria-label="4.8 rating from 79 reviews">
              <strong>4.8</strong>
              <span>79 Google reviews</span>
              <span>Self-drive cars and leasing</span>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href={phoneHref}>
                Call 093130 35553
              </a>
              <a className="btn secondary" href={mapsHref} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
        </section>

        <section className="tabs-strip" aria-label="Business sections">
          <a href="#overview">Overview</a>
          <a href="#fleet">Cars</a>
          <a href="#reviews">Reviews</a>
          <a href="#photos">Photos</a>
        </section>

        <section className="quick-info">
          <div>
            <span>Rating</span>
            <strong>4.8 from 79 reviews</strong>
          </div>
          <div>
            <span>Hours</span>
            <strong>Open - Closes 8 PM</strong>
          </div>
          <div>
            <span>Location</span>
            <strong>Bakrol Square, Anand</strong>
          </div>
        </section>

        <section className="rotating-banner" aria-live="polite">
          <div>
            <span>{bannerSlides[activeSlide].label}</span>
            <h2>{bannerSlides[activeSlide].title}</h2>
            <p>{bannerSlides[activeSlide].text}</p>
          </div>
          <div className="banner-actions">
            {bannerSlides.map((slide, index) => (
              <button
                className={index === activeSlide ? "active" : ""}
                key={slide.title}
                type="button"
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-kicker">Services</div>
          <div className="section-head">
            <h2>Choose a rental plan that fits your drive.</h2>
            <a className="text-link" href={phoneHref}>
              Ask availability
            </a>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <span>{service.title.slice(0, 2).toUpperCase()}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section fleet-section" id="fleet">
          <div className="section-kicker">Car list</div>
          <div className="section-head">
            <h2>Available cars with 6-angle popup photos</h2>
            <p>
              Click any car to view a clean six-photo sheet covering exterior
              angles and interior view.
            </p>
          </div>
          <div className="car-grid">
            {cars.map((car) => (
              <article className="car-card" key={car.name}>
                <button type="button" onClick={() => setSelectedCar(car)}>
                  <img src={car.image} alt={`${car.name} six angle gallery`} />
                  <div className="car-card-body">
                    <span>{car.type}</span>
                    <h3>{car.name}</h3>
                    <p>{car.note}</p>
                    <strong>{car.seats} - View 6 photos</strong>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section photos-section" id="photos">
          <div className="section-kicker">Photos</div>
          <div className="section-head">
            <h2>Arranged category wise</h2>
            <p>
              Vehicle and service photos grouped by rental category so visitors
              can scan the right option quickly.
            </p>
          </div>

          <div className="category-filter" aria-label="Photo categories">
            {categories.map((category) => (
              <button
                className={category === activeCategory ? "active" : ""}
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className={`photo-grid ${visiblePhotos.length === 1 ? "single" : ""}`}>
            {visiblePhotos.map((photo) => (
              <article className="photo-card" key={photo.title}>
                <img src={photo.image} alt={`${photo.title} for Drive Plus rental`} />
                <div>
                  <span>{photo.category}</span>
                  <h3>{photo.title}</h3>
                  <p>{photo.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="why-band">
          <div>
            <div className="section-kicker">Why choose us</div>
            <h2>Clean cars, fair rates, and helpful local service.</h2>
          </div>
          <div className="why-list">
            <p>Well-maintained and clean vehicles.</p>
            <p>Affordable and transparent pricing.</p>
            <p>Flexible daily, monthly, and leasing options.</p>
            <p>Professional support and on-time handover.</p>
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="section-kicker">Reviews</div>
          <div className="section-head">
            <h2>Customer highlights</h2>
            <div className="score-pill">4.8 / 5</div>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <figure key={review}>
                <blockquote>"{review}"</blockquote>
                <figcaption>Google review highlight</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="booking-band">
          <div>
            <div className="section-kicker">Ready to drive?</div>
            <h2>Call to check available cars, rent, and deposit details.</h2>
          </div>
          <a className="btn primary dark" href={phoneHref}>
            Book a Car
          </a>
        </section>

        <section className="section contact" id="contact">
          <div>
            <div className="section-kicker">Contact</div>
            <h2>Drive Plus Self Drive Car Rental</h2>
            <p>
              3rd floor, Bakrol Square, TF-19, near HP Petrol Pump,
              Purushottam Nagar, Anand, Gujarat 388315
            </p>
          </div>
          <div className="contact-panel">
            <a href={phoneHref}>
              <span>Phone</span>
              <strong>093130 35553</strong>
            </a>
            <a href={mapsHref} target="_blank" rel="noreferrer">
              <span>Directions</span>
              <strong>Open in Google Maps</strong>
            </a>
            <div>
              <span>Hours</span>
              <strong>Open - Closes 8 PM</strong>
            </div>
          </div>
        </section>
      </main>

      {selectedCar ? (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-title"
        >
            <button
              className="modal-backdrop"
              type="button"
              aria-label="Close gallery"
              onClick={closeGallery}
            />
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span>{selectedCar.type}</span>
                <h2 id="gallery-title">{selectedCar.name}</h2>
                <p>{selectedCar.note}</p>
              </div>
              <button className="modal-close" type="button" onClick={closeGallery}>
                X
              </button>
            </div>
            <img
              className="modal-gallery-img"
              src={selectedCar.image}
              alt={`${selectedCar.name} from six angles`}
            />
            <div className="angle-list">
              {galleryAngles.map((angle) => (
                <button key={angle.label} type="button" onClick={() => setSelectedAngle(angle)}>
                  {angle.label}
                </button>
              ))}
            </div>
            <div className="modal-actions">
              <a className="btn primary" href={phoneHref}>
                Call to Book
              </a>
              <a className="btn secondary light" href={mapsHref} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {selectedCar && selectedAngle ? (
        <div
          className="single-angle-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="single-angle-title"
        >
          <button
            className="modal-backdrop"
            type="button"
            aria-label="Close single photo"
            onClick={() => setSelectedAngle(null)}
          />
          <div className="single-angle-panel">
            <div className="modal-head">
              <div>
                <span>{selectedCar.name}</span>
                <h2 id="single-angle-title">{selectedAngle.label}</h2>
              </div>
              <button className="modal-close" type="button" onClick={() => setSelectedAngle(null)}>
                X
              </button>
            </div>
            <div
              className="single-angle-image"
              style={{
                backgroundImage: `url(${selectedCar.image})`,
                backgroundPosition: `${selectedAngle.x} ${selectedAngle.y}`,
              }}
              aria-label={`${selectedCar.name} ${selectedAngle.label}`}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
