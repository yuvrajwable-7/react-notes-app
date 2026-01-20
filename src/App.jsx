import { useState } from "react";

function NoteItem({note,onDelete}){
  return(
     <li>{note.text} <button style={{marginLeft:"10px"}} onClick={()=>onDelete(note.id)}>❌</button></li>

  )
}

function NoteInput({text,setText,onAdd}){
  return(
    <div>
      <input type="text" value={text} placeholder="Add note" onChange={(e)=>setText(e.target.value)} />
      <button onClick={onAdd}>Add</button>
    </div>
  )
}

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [search,setSearch]=useState("");

  return (
    <div>
      <h1>notes</h1>
      <NoteInput text={text} setText={setText} onAdd={()=>{
        if(text==""){
          return;
        }
        setNotes([...notes,{id:Date.now(),text:text}]);
        setText("");
      }}
      />
      <input type="text" placeholder="search notes..," value={search} onChange={(e)=>{setSearch(e.target.value)}} />
      <ul>
        {notes.filter((note)=>
          note.text.toLowerCase().includes(search.toLowerCase())

        )
        .map((note) => (
           <NoteItem key={note.id} note={note} onDelete={(id)=>{setNotes(notes.filter((n)=>n.id!==id))}}/>
        ))}
      </ul>
    </div>
  );

}
export default App;