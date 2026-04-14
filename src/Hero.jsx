import { motion } from "framer-motion";
import stanleyPic from "./assets/stan.jpg";


export default function Hero() {
  return (

      <motion.section
      id="home"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 bg-gray-50 text-gray-800"
    >
    <section  id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-8 md:px-20 bg-light">
      

      
      {/* Left Side: Image */}
      <motion.div
        className="relative w-60 h-60 md:w-80 md:h-80"
        initial={{ y: -10 }}
        animate={{ y: [ -10, 10, -10 ] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src={stanleyPic}
          alt="Stanley Nwaiwu"
          className="w-full h-full object-cover rounded-full shadow-lg border-4 border-accent"
        />
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/20 to-transparent"></div>
      </motion.div>

      {/* Right Side: Text */}
      <div className="text-center md:text-left max-w-lg">
        <motion.h1
          className="text-4xl md:text-5xl font-heading text-primary mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I’m <span className="text-accent">Stanley Nwaiwu</span>
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600 leading-relaxed mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Fullstack Software Engineer passionate about building <br />
          <span className="text-accent font-semibold">
            scalable, user-focused web applications.
          </span>
        </motion.p>

        <div className="flex gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="bg-accent text-primary font-semibold px-6 py-3 rounded-md shadow hover:scale-105 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border-2 border-accent text-accent font-semibold px-6 py-3 rounded-md hover:bg-accent hover:text-primary transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
    </motion.section>
  );
}
