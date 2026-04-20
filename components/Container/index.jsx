import styles from "./container.module.css";

export const Container = ({
  children,
  className = "",
  width,
  height,
  maxHeight,
  minHeight,
}) => {
  const customStyle = {
    width,
    height,
    maxHeight,
    minHeight,
  };

  return (
    <div
      className={`${styles.container} ${className}`}
      style={customStyle}
    >
      {children}
    </div>
  );
};