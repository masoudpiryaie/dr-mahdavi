export default function Loading() {
  return <><div className="route-progress" role="status" aria-live="polite"><span className="sr-only">Loading</span></div><div className="page-loader" aria-busy="true"><div className="loader-card"><div className="skeleton" style={{height:18,width:"28%"}}/><div className="skeleton" style={{height:54,width:"86%"}}/><div className="skeleton" style={{height:18,width:"70%"}}/><div className="skeleton" style={{height:280}}/></div></div></>;
}
