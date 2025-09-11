import { Link } from 'react-router-dom';
import logoDark from '@/assets/images/logo-dark.jpg';
import logoLight from '@/assets/images/logo-light.jpg';
import logoSm from '@/assets/images/logo-sm.jpg';

const LogoBox = ({
  containerClassName,
  squareLogo,
  textLogo
}) => {
  return (
    <div className={containerClassName ?? ''} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Link to="/" className="logo-dark">
        <img
          src={logoDark}
          className={textLogo?.className}
          style={{
            height: textLogo?.height ?? "100px",   // यहाँ size बढ़ाया
            width: textLogo?.width ?? "100px",     // यहाँ size बढ़ाया
            objectFit: "contain"
          }}
          alt="logo dark"
        />
      </Link>
      <Link to="/" className="logo-light">
        <img
          src={logoLight}
          className={textLogo?.className}
          style={{
            height: textLogo?.height ?? "100px",
            width: textLogo?.width ?? "100px",
            objectFit: "contain"
          }}
          alt="logo light"
        />
      </Link>
    </div>
  );
};

export default LogoBox;
