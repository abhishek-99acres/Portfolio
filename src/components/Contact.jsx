import socialLinks from "../data/socialLinks";
import MailIcon from "@mui/icons-material/Mail";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import LocationOnTwoToneIcon from '@mui/icons-material/LocationOnTwoTone';

// const Contact = () => {
//   return (
//     <section
//       id="contact"
//       className="min-h-screen flex items-center justify-center px-4 py-20"
//     >
//       <div className="max-w-4xl mx-auto w-full">
//         <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
//           Get In Touch
//         </h2>
//         <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
//           <p className="text-gray-300 text-lg text-center mb-8">
//             I'm always open to discussing new projects, creative ideas, or
//             opportunities to be part of your vision.
//           </p>
//           <div className="flex flex-wrap justify-center gap-6">
//             {socialLinks.map((social, idx) => (
//               <a
//                 key={idx}
//                 href={social.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center space-x-3 px-6 py-3 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all"
//               >
//                 <social.icon size={20} />
//                 <span>{social.label}</span>
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen items-center justify-center p-8 px-4 py-20 w-full gap-8 flex flex-col bg-slate-800/50 backdrop-blur-sm shadow-2xl"
    >
      <div className="mx-auto w-full ">

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Get In Touch
        </h2>

        <p className="text-gray-300 text-xl text-center mb-0">
          Ready to collaborate? Let's discuss your next project and bring your ideas to life.
        </p>
      </div>

      <div className="flex flex-row justify-center gap-6 p-6">

        <div className="max-w-4xl mx-auto w-full flex flex-col items-center justify-start py-4">

          <div className="max-w-4xl mx-auto w-full">
            <h4 className="text-2xl font-bold text-white mb-4 text-left">Let's Connect</h4>
          </div>

          {/* <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl"> */}
          <div className="w-full flex flex-col items-center justify-center ">
            <p className=" flex text-gray-300 text-lg text-left mb-8">
              I'm always open to discussing new projects, automation
              opportunities, or tech collaborations. Feel free to reach out!
            </p>
            <div className="w-full flex flex-col justify-around gap-4 mb-8">
              <a
                href="mailto:abhishekkumar021.me@gmail.com"
                className="flex items-center space-x-3 px-6 py-6 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all"
              >
                <MailIcon size={20} />
                <span>abhishekkumar021.me@gmail.com</span>
              </a>
              <a
                href="tel:+919125449848"
                className="flex items-center space-x-3 px-6 py-6 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all"
              >
                <SmartphoneIcon size={20} />
                <span>+91 9125449848</span>
              </a>
              <a href="https://maps.app.goo.gl/1zwXHdHafWjL8v27A" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 px-6 py-6 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all">
                <LocationOnTwoToneIcon size={20} />
                <span>Noida , Uttar Pradesh , India</span>
              </a>
            </div>
            <div className="flex justify-around gap-6">
              {/* {(socialLinks.filter((item, idx)=>{if (item.icon !== "MailIcon" || item.icon !== "SmartphoneIcon") return item})).map((social, idx))} */}
              {socialLinks.filter(item => item.label !== "Email" && item.label !== "+91 9125449848").map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-around space-x-3 px-6 py-3 bg-purple-400/10 hover:bg-purple-400/20 border border-purple-400/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all"
                >
                  <social.icon size={20} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full mx-auto bg-black/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl flex flex-col items-center justify-center text-gray-300">
          <div className="w-full">
            <h2 className="text-2xl font-bold text-left mb-8">
              Send Message
            </h2>
            <form action="" method="post" className="flex flex-col gap-4 p-8 bg-black/95 backdrop-blur-sm rounded-lg text-gray-300">
              <div className="flex lg:flex-row flex-col gap-2 w-full">

                <span className="flex flex-col gap-2 w-full">
                  <label htmlFor="name" className="text-gray-300 font-bold cursor-text">Name</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Your Name"
                    required
                    className="bg-black/95 backdrop-blur-sm rounded-lg p-2 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </span>
                <span className="flex flex-col gap-2 w-full">
                  <label htmlFor="email" className="text-gray-300 font-bold cursor-text">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="your.mail@example.com"
                    required
                    className="bg-black/95 backdrop-blur-sm rounded-lg p-2 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </span>
              </div>
              <span className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-gray-300 font-bold cursor-text">Subject</label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  placeholder="What's this about ?"
                  required
                  className="bg-black/95 backdrop-blur-sm rounded-lg p-2 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </span>
              <span className="flex flex-col gap-2">
                <label htmlFor="message" className="text-gray-300 font-bold cursor-text">Message</label>
                <textarea
                  name="message"
                  id="message"
                  cols="30"
                  rows="6"
                  placeholder="Your Message"
                  required
                  className="bg-black/95 backdrop-blur-sm rounded-lg p-2 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400"
                ></textarea>
              </span>
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all cursor-pointer font-bold text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
