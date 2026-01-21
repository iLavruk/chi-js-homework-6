const Logo = ({ src, alt = 'logo' }) => {
  return (
    <div className='logo-wrapper'>
      <img
        className='logo-image'
        src={src}
        alt={alt}
      />
    </div>
  );
};

export default Logo;
