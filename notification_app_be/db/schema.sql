CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  studentID INT,
  message TEXT,
  notificationType ENUM('Event', 'Result', 'Placement'),
  isRead BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_studentID ON notifications(studentID);
CREATE INDEX idx_notificationType ON notifications(notificationType);
CREATE INDEX idx_createdAt ON notifications(createdAt);
