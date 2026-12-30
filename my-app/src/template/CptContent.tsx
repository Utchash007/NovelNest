import React from "react";

const CptContent: React.FC<{ cpt_text: string }> = ({ cpt_text }) => {
  return (
    <div id="chapter-container" className="chapter-content">
      {cpt_text?.split(/\r?\n\s*\r?\n/).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
};

export default CptContent;
