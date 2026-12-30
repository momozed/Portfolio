export default function Footer() {
  return (
    <footer>
      <div className="footer-liens">
        <a
          href="https://www.linkedin.com/in/mohamed-zitouni-570197209/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect width="24" height="24" rx="5" fill="#0A66C2" />
            <path
              fill="#FFFFFF"
              d="M8.05 9.85H5.56v8.02h2.49V9.85ZM6.8 6.13a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9Zm11.64 7.12c0-2.4-1.28-3.52-2.99-3.52a2.58 2.58 0 0 0-2.34 1.29V9.85h-2.49c.03.67 0 8.02 0 8.02h2.49v-4.48c0-.24.02-.48.09-.65a1.37 1.37 0 0 1 1.28-.91c.9 0 1.26.69 1.26 1.7v4.34h2.7v-4.62Z"
            />
          </svg>
        </a>
        <a
          href="https://github.com/momozed"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
            <path
              fill="#181717"
              d="M12 4.2a7.8 7.8 0 0 0-2.47 15.2c.39.07.53-.17.53-.38v-1.35c-2.17.47-2.63-1.05-2.63-1.05-.35-.9-.86-1.14-.86-1.14-.71-.48.05-.47.05-.47.78.05 1.19.8 1.19.8.7 1.19 1.82.85 2.27.65.07-.5.27-.85.5-1.04-1.73-.2-3.55-.87-3.55-3.85 0-.85.3-1.55.8-2.09-.08-.2-.35-.99.08-2.06 0 0 .66-.21 2.15.8a7.46 7.46 0 0 1 3.9 0c1.49-1.01 2.15-.8 2.15-.8.43 1.07.16 1.86.08 2.06.5.54.8 1.24.8 2.09 0 2.99-1.82 3.65-3.56 3.84.28.24.53.72.53 1.45v2.15c0 .21.14.45.53.38A7.8 7.8 0 0 0 12 4.2Z"
            />
          </svg>
        </a>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=m.zitouni2218@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gmail — m.zitouni2218@gmail.com"
          title="m.zitouni2218@gmail.com"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect width="24" height="24" rx="5" fill="#FFFFFF" />
            <path fill="#4285F4" d="M5 18V8.7l3 2.25V18H5Z" />
            <path fill="#34A853" d="M16 18v-7.05l3-2.25V18h-3Z" />
            <path fill="#C5221F" d="M5 8.7V7.4c0-1.22 1.38-1.92 2.36-1.19L8 6.7v4.25L5 8.7Z" />
            <path fill="#FBBC04" d="M19 8.7V7.4c0-1.22-1.38-1.92-2.36-1.19L16 6.7v4.25L19 8.7Z" />
            <path fill="#EA4335" d="M8 6.7 12 9.7 16 6.7v4.25l-4 3-4-3V6.7Z" />
          </svg>
        </a>
      </div>

      <svg
        className="footer-signature"
        viewBox="0 0 1024 372"
        role="img"
        aria-label="Mohamed Zitouni"
      >
        <defs>
          <filter id="footer-sig-alpha" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0    0     0     0  0.933
                0    0     0     0  0.949
                0    0     0     0  1
                -0.35 -0.95 -0.25 0  1.40
              "
            />
          </filter>
        </defs>
        <image
          href="logos/signature-nom.jpg"
          x="0"
          y="0"
          width="1024"
          height="372"
          filter="url(#footer-sig-alpha)"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    </footer>
  )
}
