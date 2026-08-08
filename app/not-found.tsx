import Link from "next/link";
export default function NotFound(){return <main className="page-loader"><div className="content-card" style={{textAlign:"center"}}><span className="eyebrow">404</span><h1>Page not found</h1><p className="muted">The page may have moved or the address may be incorrect.</p><Link className="btn btn-primary" href="/en">Back home</Link></div></main>}
