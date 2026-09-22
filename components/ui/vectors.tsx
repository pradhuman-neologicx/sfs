import React from "react";

export function RightVector({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="26" height="64" viewBox="0 0 26 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      <path d="M0 0C19.3105 3.38058 29.3157 21.5257 24.7389 40.9929C22.7958 49.2582 18.2387 56.0878 11.2525 60.4581C8.63236 61.9948 6.74786 62.8199 3.85061 63.7578C6.87758 61.7938 9.37204 59.0423 11.0933 55.7686C13.6701 50.8559 14.9713 44.4863 15.2569 38.7779C15.9091 25.7391 14.0477 8.01215 1.90035 1.01056C1.28999 0.658712 0.639212 0.375567 0.0460748 0.0274122L0 0Z" fill="currentColor" />
    </svg>
  );
}

export function LeftVector({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="27" height="64" viewBox="0 0 27 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      <path d="M22.7971 0L22.8369 0.0030077C22.8559 0.0959597 22.678 0.167519 22.5878 0.223768C12.7112 6.37446 10.4085 19.8804 10.6523 30.9484C10.8849 41.5077 13.4606 53.9199 21.7865 60.8195C23.1608 61.9589 25.098 62.952 26.6711 63.7578C25.3447 63.4222 23.9177 63.1898 22.591 62.8214C21.1529 62.4216 19.7051 61.8885 18.3284 61.2986C1.37896 54.2206 -4.56052 32.0981 3.66094 15.852C7.96957 7.33788 14.1073 2.77503 22.7971 0Z" fill="currentColor" />
    </svg>
  );
}
