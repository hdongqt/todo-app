import { all } from "redux-saga/effects";
import todoSaga from "../saga/todos/todoSaga";

export default function* rootSaga() {
  yield all([todoSaga()]);
}
