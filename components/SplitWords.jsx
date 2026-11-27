/** Heading text split for the word-by-word entrance (styles in globals.css). */
export default function SplitWords({ text }) {
  return text.split(" ").map((word, index) => (
    <span key={`${word}-${index}`}>
      <span className="word" style={{ "--i": index }}>
        <span>{word}</span>
      </span>{" "}
    </span>
  ));
}
