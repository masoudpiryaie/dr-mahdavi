"use client";
export default function GlobalError({reset}:{error:Error & {digest?:string};reset:()=>void}){return <html><body><main style={{minHeight:"100vh",display:"grid",placeItems:"center",fontFamily:"Arial",padding:24}}><div><h1>Something went wrong</h1><p>Please try the page again.</p><button onClick={reset} style={{padding:"12px 18px"}}>Try again</button></div></main></body></html>}
