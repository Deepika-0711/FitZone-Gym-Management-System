import "./Topbar.css";

function Topbar(){

return(
<header className="topbar">

<div className="topbar-left">
<h2>
<span>FitZone</span> Admin Panel
</h2>
</div>


<div className="search-box">
🔍
<input 
placeholder="Search..."
/>
</div>


<div className="topbar-right">

<div className="notification">
🔔
</div>


<div className="profile">

<img 
src="https://i.pravatar.cc/100"
/>

<div>
<h4>Deepika</h4>
<p>Admin</p>
</div>

</div>

</div>

</header>
)

}

export default Topbar;