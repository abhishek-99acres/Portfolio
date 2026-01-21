import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Code,
  Briefcase,
  User,
  Home,
  ExternalLink,
  Award,
} from "lucide-react";

// const navItems = [
//   { id: "home", label: "Home", icon: Home },
//   { id: "about", label: "About", icon: User },
//   { id: "skills", label: "Skills", icon: Code },
//   { id: "projects", label: "Projects", icon: Briefcase },
//   { id: "contact", label: "Contact", icon: Mail },
// ];

const navItems = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Code },
  { id: "projects", label: "Projects", icon: ExternalLink },
  { id: "achievements", label: "Achievements", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
];

export default navItems;
