import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t bg-gray-100">
      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-10 text-center">
        <h1 className="text-sm font-medium text-muted-foreground">
          © {year}{" "}
          <a
            href="https://github.com/john-smilga"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:underline"
          >
            John Smilga
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/AndiBruehl"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground hover:underline"
          >
            Andreas Brühl
          </a>
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
