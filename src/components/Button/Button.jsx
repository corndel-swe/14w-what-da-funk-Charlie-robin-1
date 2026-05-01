import "./Button.css";

const Button = ({ isSecondary, buttonText, isInverted, inCaps }) => {
  let buttonStyles = ["button"];

  if (!isSecondary) {
    buttonStyles.push("primary");
  } else {
    buttonStyles.push("secondary")
  }

  if(isInverted) {
    buttonStyles.push("inverted")
  }

  const text = inCaps ? buttonText.toUpperCase() : buttonText

  return <button className={buttonStyles.join(" ")}>{text}</button>;
};

export default Button;
