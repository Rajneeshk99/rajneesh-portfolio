import javaImg from "../assets/tech/java.png";
import cppImg from "../assets/tech/cpp.png";
import pythonImg from "../assets/tech/python.png";
import leetcodeImg from "../assets/leetcode.png";
import codechefImg from "../assets/codechef.png";

export function TechIcon({ name, size = 16, className = "" }) {
  switch (name) {
    case "C++":
      return (
        <img
          src={cppImg}
          alt="C++"
          width={size}
          height={size}
          className={`object-contain shrink-0 ${className}`}
          loading="eager"
        />
      );

    case "Python":
      return (
        <img
          src={pythonImg}
          alt="Python"
          width={size}
          height={size}
          className={`object-contain shrink-0 ${className}`}
          loading="eager"
        />
      );

    case "Java":
      return (
        <img
          src={javaImg}
          alt="Java"
          width={size}
          height={size}
          className={`object-contain shrink-0 ${className}`}
          loading="eager"
        />
      );

    case "JavaScript":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M7 17.5c.5.8 1.4 1.3 2.5 1.3 1.4 0 2.3-.7 2.3-2.4v-6.9h-2v6.8c0 .6-.3.9-.8.9-.4 0-.7-.2-.9-.6l-1.1.9zm7.2-.1c.8.9 2 1.4 3.4 1.4 2.4 0 3.7-1.2 3.7-3.1 0-1.7-1-2.4-2.8-3.1-1.2-.5-1.6-.9-1.6-1.5 0-.6.5-1.1 1.4-1.1.8 0 1.4.3 1.8.8l1.3-1.2c-.8-.9-1.8-1.3-3.1-1.3-2.2 0-3.4 1.3-3.4 2.9 0 1.6 1 2.4 2.7 3 1.2.5 1.7.9 1.7 1.6 0 .7-.6 1.2-1.6 1.2-.9 0-1.6-.4-2.2-1.1l-1.4 1.3z"
            fill="#000000"
          />
        </svg>
      );

    case "C":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 2L2 7.8v11.4L12 25l10-5.8V7.8L12 2z" fill="#283593" />
          <path d="M12 4l8 4.6v9.2L12 22.4 4 17.8V8.6L12 4z" fill="#1A237E" />
          <path
            d="M15.5 16.2a4.8 4.8 0 01-3.5 1.3 5 5 0 01-5-5 5 5 0 015-5 4.8 4.8 0 013.5 1.3l-1.4 1.8a2.8 2.8 0 00-2.1-.9 2.8 2.8 0 00-2.8 2.8 2.8 2.8 0 002.8 2.8c.8 0 1.6-.3 2.1-.9l1.4 1.8z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "React":
    case "React.js":
    case "React Native":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="#00D8FF" />
        </svg>
      );

    case "HTML5":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#E44D26" />
          <path d="M12 3.8v16.3l4.9-1.5L18.2 3.8H12z" fill="#F16529" />
          <path d="M7.4 6.8h9.2l-.2 2.2h-7l.2 2.4h6.6l-.6 6.4-3.6 1.1-3.6-1.1-.3-3.2h2.2l.2 1.6 1.5.5 1.5-.5.2-2.3H7.6l-.2-2.3z" fill="#FFFFFF" />
        </svg>
      );

    case "CSS3":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 2l1.6 18 6.4 2 6.4-2L20 2H4z" fill="#1572B6" />
          <path d="M12 3.8v16.3l4.9-1.5L18.2 3.8H12z" fill="#33A9DC" />
          <path d="M7.4 6.8h9.2l-.2 2.2h-7l.2 2.4h6.6l-.6 6.4-3.6 1.1-3.6-1.1-.3-3.2h2.2l.2 1.6 1.5.5 1.5-.5.2-2.3H7.6l-.2-2.3z" fill="#FFFFFF" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M6.5 10.5C7.2 8.5 8.7 7.5 11 7.5c3.5 0 4.2 2.7 5.7 3.5 1 0.5 2 .5 2.8 0-0.7 2-2.2 3-4.5 3-3.5 0-4.2-2.7-5.7-3.5-1-.5-2-.5-2.8 0zm-4.5 5c.7-2 2.2-3 4.5-3 3.5 0 4.2 2.7 5.7 3.5 1 .5 2 .5 2.8 0-.7 2-2.2 3-4.5 3-3.5 0-4.2-2.7-5.7-3.5-1-.5-2-.5-2.8 0z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "Expo":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M3 18.5L9.5 5.5l2.8 5.5L7.8 18.5H3zm8.5 0l5-10 4.5 10h-9.5z"
            fill="#000020"
          />
        </svg>
      );

    case "Node.js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2l9 5.2v10.4l-9 5.2-9-5.2V7.2L12 2z"
            fill="#339933"
          />
          <path
            d="M12 4.2l7.2 4.1v8.3L12 20.7 4.8 16.6V8.3L12 4.2z"
            fill="#215732"
          />
          <path
            d="M12 6.5v11m-3.5-2l7-4"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Express":
    case "Express.js":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="10" fill="#18181B" />
          <text x="7" y="15" fill="#FFFFFF" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">
            ex
          </text>
        </svg>
      );

    case "SQL":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <ellipse cx="12" cy="6" rx="9" ry="3.5" fill="#00758F" />
          <path d="M3 6v6c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V6" stroke="#00758F" strokeWidth="2" fill="none" />
          <path d="M3 12v6c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-6" stroke="#00758F" strokeWidth="2" fill="none" />
        </svg>
      );

    case "MySQL":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3C7 3 4 7 4 11c0 4 2.5 7.5 6 8.5 1 .3 2-.2 2.5-.8.5-.6.5-1.5.2-2.2-.4-.9-.8-2-.3-2.9.5-1 1.7-1.3 2.7-1 .8.3 1.5 1 2 1.8 1.4 2.2 3.9 3.6 6.5 3.6 1.4 0 2.4-.4 2.4-1.2 0-.9-1.5-1.8-3.4-2.8-2.5-1.3-4.5-3.2-5.6-5.8-.8-1.9-2.5-5.2-7-5.2z"
            fill="#00758F"
          />
          <path d="M19 14c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1.5-1-1.5-2-1.5z" fill="#F29111" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2C12 2 5 7.5 5 13.5c0 4 3 7.5 7 8.5 4-1 7-4.5 7-8.5C19 7.5 12 2 12 2z"
            fill="#47A248"
          />
          <path
            d="M12 2v20c3.5-1 6-4.2 6-8.5 0-5.5-6-11.5-6-11.5z"
            fill="#3FA037"
          />
          <path
            d="M12 7v13"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Supabase":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M13 2.5L3.5 14h7.5L9 21.5l11.5-11.5h-8l3-7.5z"
            fill="#3ECF8E"
          />
        </svg>
      );

    case "Machine Learning":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3a5 5 0 00-4.5 2.8A4.5 4.5 0 004 10a4.5 4.5 0 001.2 3.1A4.5 4.5 0 006 17.5a4.5 4.5 0 006 3.5 4.5 4.5 0 006-3.5 4.5 4.5 0 00.8-4.4A4.5 4.5 0 0020 10a4.5 4.5 0 00-3.5-4.2A5 5 0 0012 3z"
            stroke="#1A73E8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 7v10M8 10h8M9 14h6" stroke="#1A73E8" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "OpenCV":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="7" r="4.2" stroke="#EA4335" strokeWidth="2.4" fill="none" />
          <circle cx="7" cy="16" r="4.2" stroke="#34A853" strokeWidth="2.4" fill="none" />
          <circle cx="17" cy="16" r="4.2" stroke="#4285F4" strokeWidth="2.4" fill="none" />
        </svg>
      );

    case "Computer Vision":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
            stroke="#1A73E8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3.5" fill="#1A73E8" />
        </svg>
      );

    case "Arduino":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M7.5 7.5A4.5 4.5 0 003 12a4.5 4.5 0 004.5 4.5c2.3 0 3.7-1.8 4.5-3 .8 1.2 2.2 3 4.5 3A4.5 4.5 0 0021 12a4.5 4.5 0 00-4.5-4.5c-2.3 0-3.7 1.8-4.5 3-.8-1.2-2.2-3-4.5-3z"
            stroke="#00979D"
            strokeWidth="2.2"
            fill="none"
          />
          <path d="M5.5 12h3M15.5 12h3M17 10.5v3" stroke="#00979D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case "ESP32":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#E7352C" />
          <path d="M8 8h8v8H8z" fill="#B71C1C" />
          <path d="M4 8H2M4 12H2M4 16H2M20 8h2M20 12h2M20 16h2M8 4V2M12 4V2M16 4V2M8 20v2M12 20v2M16 20v2" stroke="#E7352C" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
        </svg>
      );

    case "Cypress":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="10" fill="#17202C" />
          <text x="6" y="15.5" fill="#00BF88" fontSize="10.5" fontWeight="bold" fontFamily="sans-serif">
            cy
          </text>
        </svg>
      );

    case "Unit Testing":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M9 3h6M10 3v5l-5 8.5A2 2 0 006.8 19.5h10.4a2 2 0 001.8-3L14 8V3"
            stroke="#0284C7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 14h8" stroke="#0284C7" strokeWidth="1.8" />
        </svg>
      );

    case "Integration Testing":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
            stroke="#2563EB"
            strokeWidth="1.8"
            fill="none"
          />
          <path d="M12 22V12M3 7l9 5 9-5" stroke="#2563EB" strokeWidth="1.6" />
        </svg>
      );

    case "Accessibility Testing":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="4.5" r="2.5" fill="#1A73E8" />
          <path
            d="M4 9h16M12 9v11M8 20l4-6 4 6"
            stroke="#1A73E8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Git":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M21.6 10.7l-8.3-8.3a1.8 1.8 0 00-2.5 0L8.7 4.5l3.2 3.2a2.1 2.1 0 012.7 2.7l3 3a2.1 2.1 0 11-1.3 1.3l-2.9-2.9v4.2a2.1 2.1 0 11-1.8 0V11a2.1 2.1 0 01-1.1-1.8L7.3 6 2.4 10.7a1.8 1.8 0 000 2.5l8.3 8.3a1.8 1.8 0 002.5 0l8.4-8.3a1.8 1.8 0 000-2.5z" fill="#F05032" />
        </svg>
      );

    case "GitHub":
    case "Git & GitHub":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={`text-[#181717] ${className}`}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case "Google Colab":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M7 8a4 4 0 000 8c2.2 0 3.5-1.8 5-4-1.5-2.2-2.8-4-5-4z" fill="#F9AB00" />
          <path d="M17 8a4 4 0 010 8c-2.2 0-3.5-1.8-5-4 1.5-2.2 2.8-4 5-4z" fill="#E37400" />
        </svg>
      );

    case "Google AI Studio":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 2c.8 4.2 3.8 7.2 8 8-4.2.8-7.2 3.8-8 8-.8-4.2-3.8-7.2-8-8 4.2-.8 7.2-3.8 8-8z"
            fill="url(#gemini_grad)"
          />
          <defs>
            <linearGradient id="gemini_grad" x1="4" y1="2" x2="20" y2="18" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1A73E8" />
              <stop offset="0.5" stopColor="#9333EA" />
              <stop offset="1" stopColor="#EA4335" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "VS Code":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M17.5 2l4.5 2.5v15L17.5 22 7 14.5l-4 3-1.5-1.2 3.8-3.8-3.8-3.8 1.5-1.2 4 3L17.5 2z" fill="#007ACC" />
          <path d="M17.5 6.5L9.5 12l8 5.5V6.5z" fill="#1F9CF0" />
        </svg>
      );

    case "Postman":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path
            d="M17.2 8.5c-.4-.4-1.2-.6-1.9-.3l-5.8 2.7c-.5.2-.8.8-.7 1.3.1.5.5.9 1.1.9l2.4-.2-1.3 3.4c-.2.5 0 1.1.5 1.4.2.1.5.2.7.2.3 0 .7-.1.9-.4l4.5-7.5c.3-.5.1-1.1-.4-1.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "Vercel":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M12 3L22 20H2L12 3z" fill="#000000" />
        </svg>
      );

    case "Docker":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M10 7h2v2h-2V7zm3 0h2v2h-2V7zm-6 3h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zM4 13h2v2H4v-2zm3 0h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2z"
            fill="#2496ED"
          />
          <path
            d="M22.5 12.8c-.5-.4-1.4-.5-2.1-.2-.2-.6-.7-1.1-1.3-1.4l-.6-.3-.3.5c-.3.7-.4 1.4-.2 2.2-.4.2-1.1.5-1.9.5H3c-.5 0-.8.4-.8.9 0 2.2.8 4.3 2.3 5.9C6.4 22.4 8.7 23 11.8 23c6.8 0 11.2-4.1 11.2-10.2 0 0-.2 0-.5 0z"
            fill="#2496ED"
          />
        </svg>
      );

    case "Figma":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M8 3.5h4v5H8a2.5 2.5 0 010-5z" fill="#F24E1E" />
          <path d="M12 3.5h4a2.5 2.5 0 010 5h-4v-5z" fill="#FF7262" />
          <path d="M8 8.5h4v5H8a2.5 2.5 0 010-5z" fill="#A259FF" />
          <path d="M12 8.5h4a2.5 2.5 0 010 5h-4v-5z" fill="#1ABCFE" />
          <path d="M8 13.5h4v2.5a2.5 2.5 0 11-4-2.5z" fill="#0ACF83" />
        </svg>
      );

    case "AutoCAD":
    case "Autocad":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect width="24" height="24" rx="5" fill="#E51937" />
          <path
            d="M5 19L11.5 5h1.8L19 19h-2.5l-1.6-3.8H9.3L7.7 19H5zm4.9-5.9h4.4L12.3 8.8h-.4L9.9 13.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "CodeChef":
    case "Codeshef":
      return (
        <img
          src={codechefImg}
          alt="CodeChef"
          width={size}
          height={size}
          className={`object-contain shrink-0 ${className}`}
          loading="eager"
        />
      );

    case "HackerRank":
    case "Hackerrank":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
          <rect width="24" height="24" rx="4" fill="#00EA64" />
          <path
            d="M7 6h2.5v4.5h5V6H17v12h-2.5v-5h-5v5H7V6z"
            fill="#000000"
          />
        </svg>
      );

    case "LeetCode":
    case "Leecode":
      return (
        <img
          src={leetcodeImg}
          alt="LeetCode"
          width={size}
          height={size}
          className={`object-contain shrink-0 ${className}`}
          loading="eager"
        />
      );

    default:
      return (
        <span className="w-2 h-2 rounded-full bg-[#1A73E8]" />
      );
  }
}
