// const Footer = () => {
//   return (
//     <footer className="bg-slate-900/95 py-8 text-center text-gray-400">
//       <p>
//         &copy; {new Date().getFullYear()} Abhishek Kumar. All rights reserved.
//       </p>
//     </footer>
//   );
// };

const Footer = () => {
  return (
    <footer className="bg-slate-900/95 py-8 text-center text-gray-400">
      <p>
        &copy; {new Date().getFullYear()} Abhishek Kumar. All rights reserved.
      </p>
      <p className="text-sm mt-2">Built with React & Tailwind CSS</p>
    </footer>
  );
};

export default Footer;
