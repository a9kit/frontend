// Wrong way
// Parent component
const Parent = () => {
  return (
    <Child
      onClick={() => doSomething()}
    />
  );
};

// New function on every render
// New reference each time
// React.memo cannot help

// Correct way
// Parent component
const handleClick = useCallback(() => {
  doSomething();
}, []);

<Child onClick={handleClick} />;

// Same function reference
// Props stay equal
// React.memo works

