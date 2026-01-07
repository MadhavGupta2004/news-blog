
const NavBar = ({setCategory}) => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"><span className="badge bg-light text-dark fs-4">NewsMag</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
       <ul className="navbar-nav">
        <li className="nav-item">
         <div className="nav-link" onClick={()=>{
            setCategory("technology")
         }}>Technology</div>
        </li>
        <li className="nav-item">
         <div className="nav-link" href="#" onClick={()=>{
            setCategory("science")
         }} >Science</div>
        </li>
        <li className="nav-item">
         <div className="nav-link" href="#" onClick={()=>{
            setCategory("sports")
         }}>Sports</div>
        </li>
        <li className="nav-item">
         <div className="nav-link" href="#" onClick={()=>{
            setCategory("entertainment")
         }}>Enterntainment</div>
        </li>
        <li className="nav-item">
         <div className="nav-link" href="#" onClick={()=>{
            setCategory("health")
         }}>Health</div>
        </li>
       </ul>
       
        <a className="nav-link disabled" aria-disabled="true">Disabled</a>
      </div>
    </div>
  </div>
</nav>
  )
}
export default NavBar;
