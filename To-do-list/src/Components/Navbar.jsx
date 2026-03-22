const Navbar = ({data,fn}) => {

  return (
    <div>
        <button onClick={()=>{fn(10)}}>Set 10</button>
    </div>
  )
}

export default Navbar
