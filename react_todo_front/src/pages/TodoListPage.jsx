import { useEffect, useState } from "react";
import styles from "./pagelayout.module.css";
import axios from "axios";
import TodoList from "../component/todo/TodoList";

const TodoListPage = () => {
  const [todoList, setTodoList] = useState([]);
  const backServer = import.meta.env.VITE_BACKSERVER;
  useEffect(() => {
    axios
      .get(`${backServer}/todos`)
      .then((res) => {
        if (res.data !== null) {
          setTodoList(res.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className={styles.page}>
      {/*styles. .뒤에 오는 이름이 css에서 사용할 클래스명이다.*/}
      <h3 className={styles.page_title}>TODO 목록</h3>
      <TodoList todoList={todoList} />
    </div>
  );
};

export default TodoListPage;
