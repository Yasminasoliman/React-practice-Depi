import "./TheHeader.css";
import { useEffect } from "react";

function TheHeader({ headerLinks }) {
  useEffect(() => {
    console.log("TheHeader useEffect");
    return () => console.log("removed TheHeader");
  }, []);
  return (
    <header>
      <nav>
        <ul>
          {headerLinks.map(({ title, path }) => (
            <li key={path}>
              <a href={path}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default TheHeader;
