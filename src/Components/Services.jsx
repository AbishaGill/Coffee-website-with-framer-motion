import React from "react";
import { easeInOut, motion } from "framer-motion";
import coffee1 from "../assets/coffee1.png";
import coffee3 from "../assets/coffee3.png";

const servicesData = [
  {
    id: 1,
    image: coffee1,
    title: "Black Coffee",
    subtitle: "Strong and bold coffee for a perfect start to your day.",
  },
  {
    id: 2,
    image: coffee3,
    title: "Hot Coffee",
    subtitle: "Warm and comforting coffee, perfect for chilly mornings.",
  },
  {
    id: 3,
    image: coffee1,
    title: "Cold Coffee",
    subtitle: "Chilled and refreshing, ideal for summer days.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 150, damping: 10, ease: "easeInOut" },
  },
};

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { delay: 0.6, staggerChildren: 0.4 },
  },
};

const Services = () => {
  return (
    <div className="my-16 w-full flex flex-col items-center">
      {/* ✅ Header Section */}
      <div className="text-center max-w-lg mx-auto space-y-2">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.2 }}
          className="text-3xl font-bold text-lightDark"
        >
          Fresh and <span className="text-primary">Tasty Coffee</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10, delay: 0.6 }}
          className="text-sm opacity-50"
        >
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi quidem
          cumque ipsum, dolorem hic incidunt at.
        </motion.p>
      </div>

      {/* ✅ Fixed Card Section (Now properly aligned) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full px-4 md:px-8 lg:px-12"
      >
        {servicesData.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            className="text-center p-4 space-y-6"
          >
            <img
              src={service.image}
              alt={service.title}
              className="img-shadow-2 max-w-[200px] mx-auto hover:scale-110 duration-300 cursor-pointer"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-primary">{service.title}</h1>
              <p className="text-darkGray">{service.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
