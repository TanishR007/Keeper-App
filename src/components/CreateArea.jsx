import React, { useState } from "react";

function CreateArea(props) {
  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setNote((preValue) => {
      if (name === "title")
        return {
          title: value,
          content: preValue.content,
        };
      else if (name === "content")
        return {
          title: preValue.title,
          content: value,
        };
    });
  }

  function submitNote(event) {
    event.preventDefault();
    props.onAdd(note);
  }

  return (
    <div>
      <form onSubmit={submitNote}>
        <input
          name="title"
          placeholder="Title"
          value={note.title}
          onChange={handleChange}
        />
        <textarea
          name="content"
          placeholder="Take a note..."
          rows="3"
          value={note.content}
          onChange={handleChange}
        />
        <button>Add</button>
      </form>
    </div>
  );
}

export default CreateArea;
