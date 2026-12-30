import { useEffect, useState } from "preact/hooks";
import LogItem from "./LogItem";
import { getStoredLogs, clearStoredLogs } from "../../../util/log";

export default function Logs() {
  const [logs, setLogs] = useState(/** @type {any[]} */ ([]));

  useEffect(() => {
    (async () => {
      setLogs(await getStoredLogs());
    })();

    const interval = setInterval(async () => {
      setLogs(await getStoredLogs());
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container container--full">
      <h1 className="section-heading">Logs</h1>
      {logs.length ? (
        <ul className="logs container--scrollable">
          {logs.map((log, i) => (
            <LogItem key={i} log={log} />
          ))}
        </ul>
      ) : (
        <p className="metadata">No logs found</p>
      )}
      <p className="action-buttons text-right">
        <button
          type="button"
          className="button button-outline"
          onClick={() => {
            clearStoredLogs();
            setLogs([]);
          }}
        >
          Clear logs
        </button>
      </p>
    </div>
  );
}
