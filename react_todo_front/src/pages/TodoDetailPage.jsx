import TodoDetail from "../component/todo/TodoDetail";
import styles from "./pagelayout.module.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const TodoDetailPage = () => {
  const params = useParams();
  const todoNo = params.todoNo;
  const backServer = import.meta.env.VITE_BACKSERVER;
  const [todo, setTodo] = useState(null);

  useEffect(() => {
    axios
      .get(`${backServer}/todos/${todoNo}`)
      .then((res) => {
        console.log(res.data);
        setTodo(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className={styles.page}>
      <h3 className={styles.page_title}>TODO 상세보기</h3>
      {todo && <TodoDetail todo={todo} />}
    </div>
  );
};

export default TodoDetailPage;
