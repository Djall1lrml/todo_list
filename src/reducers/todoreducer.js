import { v4 as myid } from "uuid";
export default function Reducer(Currenttodos, action) {
  switch (action.type) {
    case "added": {
      const newtodo = {
        id: myid(),
        title: action.payload.newTitle,
        details: "",
        isCompleted: false,
      };
      const updated = [...Currenttodos, newtodo];
      localStorage.setItem("todos", JSON.stringify(updated));
      return updated;
    }

    default: {
      throw Error("error hh");
    }
  }
  return [];
}
