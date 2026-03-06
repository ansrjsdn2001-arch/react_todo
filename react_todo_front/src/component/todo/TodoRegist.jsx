import { useState } from "react";
import styles from "./TodoRegist.module.css";

const TodoRegist = ({ registTodo }) => {
  const [todo, setTodo] = useState({
    todoContent: "",
    todoWriter: "",
  });

  const inputTodo = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    const newTodo = { ...todo, [name]: value };
    setTodo(newTodo);
  };
  const submit = (e) => {
    e.preventDefault(); //form태그의 기본 이벤트를 막기 위한 코드
    if (todo.todoContent === "" || todo.todoWriter === "") {
      return;
    }
    registTodo(todo);
  };
  return (
    <form onSubmit={submit} className={styles.form}>
      {/*form태그를 사용하면 get방식으로 넘어가서 기본 이벤트를 날려줘야 하지만 
        엔터 이벤트를 잡지 않아도 기본적으로 동작한다.*/}
      <div className={styles.input_wrap}>
        <label htmlFor="todoWriter">작성자</label>
        <input
          type="text"
          name="todoWriter"
          id="todoWriter"
          value={todo.todoWriter}
          onChange={inputTodo}
        ></input>
      </div>

      <div className={styles.input_wrap}>
        <label htmlFor="todoContent">내용</label>
        <input
          type="text"
          name="todoContent"
          id="todoContent"
          value={todo.todoContent}
          onChange={inputTodo}
        ></input>

        <div className={styles.button_wrap}>
          <button className={styles.btn} type="submit">
            등록하기
          </button>
        </div>
      </div>
    </form>
  );
};

export default TodoRegist;
