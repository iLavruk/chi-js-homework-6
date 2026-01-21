const Wrapper = ({ children }) => {
  return (
    <div className='wrapper'>
      <h1>Hello, React!</h1>
      <div className='content'>{children}</div>
    </div>
  );
};

export default Wrapper;
