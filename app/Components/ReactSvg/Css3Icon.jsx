const Css3Icon = ({ size = 40, className = "" }) => {
  return (
    <div
      className={`icon-wrapper css3-wrapper ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        className="icon-logo css3-logo"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        style={{
          width: "55%",
          height: "55%",
          fill: "#264de4",
        }}
      >
        <path d="m3 2 1.578 17.824L12 22l7.467-2.175L21 2H3Zm14.049 6.048H9.075l.172 2.016h7.697l-.626 6.565-4.246 1.381-4.281-1.455-.288-2.932h2.024l.16 1.411 2.4.815 2.346-.763.297-3.005H7.416l-.562-6.05h10.412l-.217 2.017Z" />
      </svg>
    </div>
  );
};

export default Css3Icon;
