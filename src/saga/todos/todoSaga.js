import { call, put, takeLatest } from "redux-saga/effects";
import {
  fetchTodosRequest,
  fetchTodosSuccess,
  fetchTodosFailure,
  addTodoRequest,
  addTodoSuccess,
  toggleTodoRequest,
  toggleTodoSuccess,
} from "./todoSlice";
import todoApi from "./todoAPI";

function* fetchTodos() {
  try {
    const data = yield call(todoApi.getAll);
    yield put(fetchTodosSuccess(data));
  } catch (error) {
    yield put(fetchTodosFailure(error.message));
  }
}

function* addTodo(action) {
  const newTodo = yield call(todoApi.add, action.payload);
  yield put(addTodoSuccess(newTodo));
}

function* toggleTodo(action) {
  const updated = yield call(todoApi.toggle, action.payload);
  yield put(toggleTodoSuccess(updated));
}

export default function* todoSaga() {
  yield takeLatest(fetchTodosRequest.type, fetchTodos);
  yield takeLatest(addTodoRequest.type, addTodo);
  yield takeLatest(toggleTodoRequest.type, toggleTodo);
}
