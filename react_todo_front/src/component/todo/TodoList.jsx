import { useNavigate } from "react-router-dom";
import styles from "./TodoList.module.css";

const TodoList = ({ todoList }) => {
  //ㄴ구조분해 할당(처음 받을 때 변수로 받음 중괄호 써줘야 함)
  //const todoList = props.todoList;

  return (
    <div className={styles.list}>
      {todoList.map((todo, i) => {
        return <TodoItem todo={todo} key={"todo-" + i} />;
      })}
    </div>
  );
};

const TodoItem = ({ todo }) => {
  console.log(todo);
  const navigate = useNavigate();
  //ㄴ구조분해 할당
  //const todo = props.todo;
  return (
    <ul
      className={styles.item}
      onClick={() => {
        navigate(`/detail/${todo.todoNo}`);
      }}
    >
      <li className={styles.content}>
        <span className={styles.todo_content}>{todo.todoContent}</span>
        <span className={styles.todo_writer}>{todo.todoWriter}</span>
      </li>
      <li>
        <span className={todo.todoDone === 0 ? styles.badge2 : styles.badge1}>
          {todo.todoDone === 0 ? "진행중" : "완료"}
        </span>
      </li>
    </ul>
  );
};

export default TodoList;
