import "./CSS/ToDoItems.css"
import tick from "./assets/tick.png"
import cross from "./assets/cross.png"
import not_tick from "./assets/not_tick.png"

const ToDoItems = ({no,display,text,setTodos}) => {

    const deletee = (no)=>{
        let data =JSON.parse(localStorage.getItem("todos"));
        data = data.filter(todo => todo.no !== no)
        setTodos(data)
    }

    const toggle = ()=>{
        let data= JSON.parse(localStorage.getItem("todos"))
        for(let i = 0 ; i<data.length;i++){
            if (data[i].no===no) {
                data[i].display = "line-through"
                
            }
            else{
                data[i].display = ""
            }
            break;
        }
        setTodos(data);
    }

  return (
    <div className="todoitems">
        <div className={`todoitems-container ${display}`} onClick={()=>{toggle(no)}}>
            {display===""?<img src={not_tick} alt="" />:<img src={tick} alt="" />}
            <div className="todoitems-text">{text}</div>
        </div>
        <img className="todoitems-cross-icon" onClick={()=>{deletee(no)}} src={cross} alt="" />
    </div>
  )
}

export default ToDoItems