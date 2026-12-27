import { Fragment } from "react";

// Each word rises out of its own mask. Real spaces stay in the text, so it reads, wraps and copies normally.
export default function SplitText({ children, start = 0 }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 && " "}
      <span className="split-word"><span style={{ "--word": start + index }}>{word}</span></span>
    </Fragment>
  ));
}
