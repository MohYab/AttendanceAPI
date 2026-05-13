-- Testdata för attendance_db
-- Kör detta i din MariaDB databas för att fylla tabellerna med exempeldata

USE attendance_db;

-- Rensa befintlig data (om du vill börja om från scratch)
-- SET FOREIGN_KEY_CHECKS = 0;
-- TRUNCATE TABLE attendance;
-- TRUNCATE TABLE students;
-- TRUNCATE TABLE lessons;
-- SET FOREIGN_KEY_CHECKS = 1;

-- ============================================
-- STUDENTS - Lägg till studenter
-- ============================================

INSERT INTO students (firstName, lastName, email, className) VALUES
('Emma', 'Andersson', 'emma.andersson@school.se', 'TE22A'),
('Lucas', 'Johansson', 'lucas.johansson@school.se', 'TE22A'),
('Maja', 'Karlsson', 'maja.karlsson@school.se', 'TE22A'),
('Oscar', 'Nilsson', 'oscar.nilsson@school.se', 'TE22A'),
('Elsa', 'Eriksson', 'elsa.eriksson@school.se', 'TE22A'),
('William', 'Larsson', 'william.larsson@school.se', 'TE22B'),
('Astrid', 'Olsson', 'astrid.olsson@school.se', 'TE22B'),
('Hugo', 'Persson', 'hugo.persson@school.se', 'TE22B'),
('Saga', 'Svensson', 'saga.svensson@school.se', 'TE22B'),
('Alexander', 'Gustafsson', 'alexander.gustafsson@school.se', 'TE22B'),
('Linnea', 'Pettersson', 'linnea.pettersson@school.se', 'TE23A'),
('Oliver', 'Jonsson', 'oliver.jonsson@school.se', 'TE23A'),
('Ines', 'Hansson', 'ines.hansson@school.se', 'TE23A'),
('Liam', 'Bengtsson', 'liam.bengtsson@school.se', 'TE23A'),
('Stella', 'Berg', 'stella.berg@school.se', 'TE23A');

-- ============================================
-- LESSONS - Lägg till lektioner
-- ============================================

INSERT INTO lessons (subject, lessonDate, startTime, endTime, teacherName) VALUES
-- Vecka 1 - Programmering
('Programmering 1', '2026-05-04', '08:00:00', '09:30:00', 'Anna Bergström'),
('Programmering 1', '2026-05-04', '10:00:00', '11:30:00', 'Anna Bergström'),
('Programmering 1', '2026-05-05', '08:00:00', '09:30:00', 'Anna Bergström'),

-- Vecka 1 - Webbutveckling
('Webbutveckling 1', '2026-05-04', '13:00:00', '14:30:00', 'Erik Lundqvist'),
('Webbutveckling 1', '2026-05-06', '08:00:00', '09:30:00', 'Erik Lundqvist'),

-- Matematik
('Matematik 2', '2026-05-05', '10:00:00', '11:30:00', 'Maria Karlsson'),
('Matematik 2', '2026-05-06', '10:00:00', '11:30:00', 'Maria Karlsson'),

-- Engelska
('Engelska 6', '2026-05-05', '13:00:00', '14:30:00', 'John Smith'),
('Engelska 6', '2026-05-07', '08:00:00', '09:30:00', 'John Smith'),

-- Svenska
('Svenska 2', '2026-05-06', '13:00:00', '14:30:00', 'Lisa Svensson'),
('Svenska 2', '2026-05-07', '10:00:00', '11:30:00', 'Lisa Svensson'),

-- Datalagring (för TE23A)
('Datalagring', '2026-05-07', '13:00:00', '14:30:00', 'Niklas Mårtensson');

-- ============================================
-- ATTENDANCE - Registrera närvaro
-- ============================================

-- Lektion 1: Programmering 1 (2026-05-04 08:00) - TE22A klassen
-- Alla närvarande utom Oscar som är sen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 1, 'present', NULL, 'Anna Bergström'),
(2, 1, 'present', NULL, 'Anna Bergström'),
(3, 1, 'present', NULL, 'Anna Bergström'),
(4, 1, 'late', 'Kom 15 min för sent', 'Anna Bergström'),
(5, 1, 'present', NULL, 'Anna Bergström');

-- Lektion 2: Programmering 1 (2026-05-04 10:00) - TE22A klassen
-- Emma frånvarande, resten närvarande
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 2, 'absent', 'Sjuk', 'Anna Bergström'),
(2, 2, 'present', NULL, 'Anna Bergström'),
(3, 2, 'present', NULL, 'Anna Bergström'),
(4, 2, 'present', NULL, 'Anna Bergström'),
(5, 2, 'present', NULL, 'Anna Bergström');

-- Lektion 3: Programmering 1 (2026-05-05 08:00) - TE22A klassen
-- Alla närvarande
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 3, 'present', NULL, 'Anna Bergström'),
(2, 3, 'present', NULL, 'Anna Bergström'),
(3, 3, 'present', NULL, 'Anna Bergström'),
(4, 3, 'present', NULL, 'Anna Bergström'),
(5, 3, 'present', NULL, 'Anna Bergström');

-- Lektion 4: Webbutveckling 1 (2026-05-04 13:00) - TE22B klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(6, 4, 'present', NULL, 'Erik Lundqvist'),
(7, 4, 'present', NULL, 'Erik Lundqvist'),
(8, 4, 'absent', 'Tandläkarbesök', 'Erik Lundqvist'),
(9, 4, 'present', NULL, 'Erik Lundqvist'),
(10, 4, 'present', NULL, 'Erik Lundqvist');

-- Lektion 5: Webbutveckling 1 (2026-05-06 08:00) - TE22B klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(6, 5, 'present', NULL, 'Erik Lundqvist'),
(7, 5, 'late', 'Bussen var sen', 'Erik Lundqvist'),
(8, 5, 'present', NULL, 'Erik Lundqvist'),
(9, 5, 'present', NULL, 'Erik Lundqvist'),
(10, 5, 'absent', 'Sjuk', 'Erik Lundqvist');

-- Lektion 6: Matematik 2 (2026-05-05 10:00) - TE22A klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 6, 'present', NULL, 'Maria Karlsson'),
(2, 6, 'present', NULL, 'Maria Karlsson'),
(3, 6, 'excused', 'Läkarbesök med intyg', 'Maria Karlsson'),
(4, 6, 'present', NULL, 'Maria Karlsson'),
(5, 6, 'present', NULL, 'Maria Karlsson');

-- Lektion 7: Matematik 2 (2026-05-06 10:00) - TE22A klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 7, 'present', NULL, 'Maria Karlsson'),
(2, 7, 'present', NULL, 'Maria Karlsson'),
(3, 7, 'present', NULL, 'Maria Karlsson'),
(4, 7, 'late', '10 min för sent', 'Maria Karlsson'),
(5, 7, 'present', NULL, 'Maria Karlsson');

-- Lektion 8: Engelska 6 (2026-05-05 13:00) - TE22B klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(6, 8, 'present', NULL, 'John Smith'),
(7, 8, 'present', NULL, 'John Smith'),
(8, 8, 'present', NULL, 'John Smith'),
(9, 8, 'present', NULL, 'John Smith'),
(10, 8, 'present', NULL, 'John Smith');

-- Lektion 9: Engelska 6 (2026-05-07 08:00) - TE22B klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(6, 9, 'absent', 'Ingen anledning angiven', 'John Smith'),
(7, 9, 'present', NULL, 'John Smith'),
(8, 9, 'present', NULL, 'John Smith'),
(9, 9, 'late', 'Glömde klockan', 'John Smith'),
(10, 9, 'present', NULL, 'John Smith');

-- Lektion 10: Svenska 2 (2026-05-06 13:00) - TE22A klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 10, 'present', NULL, 'Lisa Svensson'),
(2, 10, 'present', NULL, 'Lisa Svensson'),
(3, 10, 'present', NULL, 'Lisa Svensson'),
(4, 10, 'present', NULL, 'Lisa Svensson'),
(5, 10, 'absent', 'Sjuk', 'Lisa Svensson');

-- Lektion 11: Svenska 2 (2026-05-07 10:00) - TE22A klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(1, 11, 'present', NULL, 'Lisa Svensson'),
(2, 11, 'present', NULL, 'Lisa Svensson'),
(3, 11, 'present', NULL, 'Lisa Svensson'),
(4, 11, 'present', NULL, 'Lisa Svensson'),
(5, 11, 'excused', 'Fortsatt sjuk med läkarintyg', 'Lisa Svensson');

-- Lektion 12: Datalagring (2026-05-07 13:00) - TE23A klassen
INSERT INTO attendance (studentId, lessonId, status, notes, markedBy) VALUES
(11, 12, 'present', NULL, 'Niklas Mårtensson'),
(12, 12, 'present', NULL, 'Niklas Mårtensson'),
(13, 12, 'late', 'Hade problem med skåpet', 'Niklas Mårtensson'),
(14, 12, 'present', NULL, 'Niklas Mårtensson'),
(15, 12, 'present', NULL, 'Niklas Mårtensson');

-- ============================================
-- Verifiera att datan lades till
-- ============================================

SELECT 'Antal studenter:' AS info, COUNT(*) AS antal FROM students;
SELECT 'Antal lektioner:' AS info, COUNT(*) AS antal FROM lessons;
SELECT 'Antal närvaroregistreringar:' AS info, COUNT(*) AS antal FROM attendance;
