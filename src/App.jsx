import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { goBusy, goOffline, goOnline } from "./features/user/userSlice";

function App() {
  const status = useSelector((state) => state.user.status);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Your Status</h1>

        <div className={`status ${status.toLowerCase()}`}>{status}</div>

        <div className="buttons">
          <button className="btn online" onClick={() => dispatch(goOnline())}>
            Online
          </button>

          <button className="btn offline" onClick={() => dispatch(goOffline())}>
            Offline
          </button>

          <button className="btn busy" onClick={() => dispatch(goBusy())}>
            Busy
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
