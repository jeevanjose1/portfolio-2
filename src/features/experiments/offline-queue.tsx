"use client";

import { Check, Clock, Send, Wifi, WifiOff } from "lucide-react";
import { type FormEvent, useState } from "react";

type Message = { id: number; text: string; queued: boolean };

type Queue = {
  online: boolean;
  messages: Message[];
};

export function OfflineQueue() {
  const [queue, setQueue] = useState<Queue>({ online: true, messages: [] });
  const [draft, setDraft] = useState("");
  const queued = queue.messages.filter((message) => message.queued).length;

  function toggleConnection() {
    setQueue((current) => ({
      online: !current.online,
      messages: current.online
        ? current.messages
        : current.messages.map((message) => ({ ...message, queued: false })),
    }));
  }

  function addMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setQueue((current) => ({
      ...current,
      messages: [
        ...current.messages,
        { id: current.messages.length, text, queued: !current.online },
      ],
    }));
    setDraft("");
  }

  return (
    <div className="experiment-stage offline-queue">
      <div className="experiment-stage-header">
        <p className="experiment-label" aria-live="polite">
          {queue.online ? (
            <Wifi size={16} aria-hidden />
          ) : (
            <WifiOff size={16} aria-hidden />
          )}
          {queue.online ? "Online" : "Offline"}
        </p>
        <button
          className="experiment-button"
          type="button"
          onClick={toggleConnection}
        >
          {queue.online ? "Go offline" : "Reconnect"}
        </button>
      </div>
      <form className="queue-form" onSubmit={addMessage}>
        <label htmlFor="experiment-message">Sample message</label>
        <div className="queue-input">
          <input
            id="experiment-message"
            maxLength={80}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="e.g. Confirm pickup point"
          />
          <button
            className="experiment-button"
            type="submit"
            disabled={!draft.trim()}
          >
            {queue.online ? "Send" : "Queue"} <Send size={14} aria-hidden />
          </button>
        </div>
      </form>
      <p className="queue-status" aria-live="polite">
        {queued} queued · {queue.messages.length - queued} synced
      </p>
      {queue.messages.length > 0 && (
        <ul className="queue-list" aria-label="Sample messages">
          {queue.messages.map((message) => (
            <li key={message.id}>
              <span>{message.text}</span>
              <span className="queue-message-status">
                {message.queued ? (
                  <Clock size={14} aria-hidden />
                ) : (
                  <Check size={14} aria-hidden />
                )}
                {message.queued ? "Queued" : "Synced"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
