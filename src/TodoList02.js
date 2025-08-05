import React, { useState, useEffect } from 'react';
import { TrashIcon, Check } from 'lucide-react';

function Todoitem(props) {
  return (
    <>
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '8px',
        }}
      >
        <li
          style={{
            textDecoration: props.item.completed ? 'line-through' : 'none',
            listStyle: 'none',
            flex: 1,
          }}
        >
          {props.item.text}
        </li>
        <TrashIcon
          onClick={() => {
            props.removeItem(props.index);
          }}
          style={{ cursor: 'pointer', color: '#dc3545' }}
          size={16}
        />
        <Check
          onClick={() => {
            props.markCompleted(props.index);
          }}
          style={{
            cursor: 'pointer',
            color: props.item.completed ? '#28a745' : '#6c757d',
          }}
          size={16}
        />
      </span>
    </>
  );
}

export default function TodoList02() {
  let [inputText, setInputText] = useState('');
  let [listIt, setListIt] = useState([]);

  const markCompleted = (key) => {
    let newData = [...listIt];
    newData[key] = {
      ...newData[key],
      completed: !newData[key].completed,
    };
    setListIt(newData);
  };

  const removeItem = (key) => {
    let newData = [...listIt];
    newData.splice(key, 1);
    setListIt(newData);
  };

  const handleClick = () => {
    if (inputText.trim()) {
      setListIt([...listIt, { text: inputText.trim(), completed: false }]);
      setInputText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Todo List</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add your Todo"
          style={{
            flex: 1,
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
          }}
        />
        <button
          onClick={handleClick}
          style={{
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Add
        </button>
      </div>
      <ul style={{ padding: 0 }}>
        {listIt.map((item, key) => {
          return (
            <Todoitem
              key={key}
              index={key}
              item={item}
              removeItem={removeItem}
              markCompleted={markCompleted}
            />
          );
        })}
      </ul>
    </div>
  );
}
