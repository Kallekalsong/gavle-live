/// <reference types="vite/client" />
interface Window {
  [key: string]: any;
}

declare module 'react' {
  interface HTMLAttributes<T> extends React.HTMLAttributes<T> {}
}
