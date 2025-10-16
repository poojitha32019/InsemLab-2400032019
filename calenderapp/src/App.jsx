import { useState } from "react";
import "./App.css";

function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [events, setEvents] = useState([]);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", time: "", emoji: "" });
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", { month: "long" });

  const handleDateClick = (day) => {
    const date = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(date);
    setShowAddPanel(true);
  };

  const handleAddEvent = () => {
    if (!newEvent.title.trim()) return;
    setEvents([...events, { ...newEvent, date: selectedDate }]);
    setNewEvent({ title: "", time: "", emoji: "" });
    setShowAddPanel(false);
  };

  const handleMonthChange = (direction) => {
    if (direction === "prev") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else setCurrentMonth(currentMonth - 1);
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else setCurrentMonth(currentMonth + 1);
    }
  };

  const selectedEvents = events.filter((e) => e.date === selectedDate);

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">📅 My Calendar</h2>
        <div className="mini-calendar">
          <h3>{monthName} {currentYear}</h3>
          <div className="month-nav">
            <button onClick={() => handleMonthChange("prev")}>◀</button>
            <button onClick={() => handleMonthChange("next")}>▶</button>
          </div>
          <div className="mini-grid">
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              const date = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const hasEvent = events.some((e) => e.date === date);
              return (
                <div
                  key={day}
                  className={`mini-day ${hasEvent ? "has-event" : ""} ${selectedDate === date ? "selected" : ""}`}
                  onClick={() => handleDateClick(day)}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        <div className="event-list">
          <h3>Today's Events</h3>
          {selectedEvents.length > 0 ? (
            selectedEvents.map((e, i) => (
              <div key={i} className="event-item">
                <span>{e.emoji}</span>
                <div>
                  <strong>{e.title}</strong>
                  <p>{e.time}</p>
                </div>
              </div>
            ))
          ) : (
            <p>No events</p>
          )}
        </div>
      </div>

      {/* Main Calendar */}
      <div className="main-calendar">
        <h2>{monthName} {currentYear}</h2>
        <div className="calendar-grid">
          {[...Array(daysInMonth)].map((_, i) => {
            const day = i + 1;
            const date = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const hasEvent = events.some((e) => e.date === date);
            return (
              <div
                key={day}
                className={`day-cell ${hasEvent ? "has-event" : ""}`}
                onClick={() => handleDateClick(day)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Overlay + Add Event Panel */}
      {showAddPanel && (
        <>
          <div className="overlay" onClick={() => setShowAddPanel(false)}></div>
          <div className="add-event-panel">
            <h3>Add Event for {selectedDate}</h3>
            <input
              type="text"
              placeholder="Event name..."
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            />
            <input
              type="time"
              value={newEvent.time}
              onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
            />

            <div className="emoji-picker-area">
              <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                {newEvent.emoji || "😀 Add Emoji"}
              </button>
              {showEmojiPicker && (
                <div className="emoji-picker">
                  {["😀", "🎉", "💼", "❤️", "🎓", "🏖️", "🚀", "🍕", "🕹️"].map((em, i) => (
                    <span
                      key={i}
                      onClick={() => {
                        setNewEvent({ ...newEvent, emoji: em });
                        setShowEmojiPicker(false);
                      }}
                    >
                      {em}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="btns">
              <button className="save" onClick={handleAddEvent}>Save</button>
              <button className="cancel" onClick={() => setShowAddPanel(false)}>Cancel</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
