function FeedbackMessage({ type, text }) {
  if (!text) return null;
  return <p className={`feedback ${type}`}>{text}</p>;
}

export default FeedbackMessage;
