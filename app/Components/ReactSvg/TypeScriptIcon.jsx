const TypeScriptIcon = ({ size = 40, className = "" }) => {
  return (
    <div
      className={`icon-wrapper ts-wrapper ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        className="icon-logo"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        style={{
          width: "65%",
          height: "65%",
        }}
      >
        <path
          d="M2 16h2v12H2V16Zm4-1h2v7.05L12.5 8h2.3l4.35 14.05V15h1.85v12h-1.8l-4.4-14.65L9.95 27H7.7L4 13.2V27H2V15Z"
          style={{ fill: "#3178c6" }}
        />
        <path
          d="M24.05 18.1c0-2.5-1.35-4.5-3.8-4.5-2.5 0-4.1 2-4.1 4.5 0 2.95 1.7 4.4 4.2 4.4 1.3 0 2.3-.3 3.1-.8v-2.9c-.7.4-1.5.65-2.4.65-1 0-1.8-.35-1.95-1.5h5.2c.05-.3.05-.6.05-.85Zm-5.15-1c0-1.1.7-1.55 1.3-1.55.6 0 1.2.45 1.2 1.55h-2.5Z"
          style={{ fill: "#3178c6" }}
        />
        <path
          d="M26 8h-2v2h-1v2h1v8c0 1.7 1 2.5 2.5 2.5.5 0 1-.1 1.5-.3v-1.8c-.3.1-.7.15-1 .15-.7 0-1-.3-1-1V12h2V8h-2Z"
          style={{ fill: "#3178c6" }}
        />
      </svg>
    </div>
  );
};

export default TypeScriptIcon;
