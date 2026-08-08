import Link from "next/link";
export default function LocalNotFound(){return <main className="page-loader"><div className="content-card" style={{textAlign:"center"}}><span className="eyebrow">404</span><h1>Page not found</h1><p className="muted">This localized page does not exist.</p><Link className="btn btn-primary" href="/en">Home</Link></div></main>}
