import React from "react";
import { Link } from "react-router-dom";

interface CptIntroProps {
  chapter_title: string;
  novel_id: string;
  novelName?: string;
}

const CptIntro: React.FC<CptIntroProps> = ({ chapter_title, novel_id, novelName }) => {
  return (
    <div className="reader-heading">
      <h1 itemProp="headline">{chapter_title}</h1>
      {novelName && <Link className="booktitle" to={`/novel/${novel_id}`}>{novelName}</Link>}
    </div>
  );
};

export default CptIntro;
