CREATE DATABASE IF NOT EXISTS travel_planner;
USE travel_planner;
-- drop database travel_planner; 

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50) not null,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    active_yn BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_name VARCHAR(255) NOT NULL unique,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    active_yn BOOLEAN DEFAULT TRUE
);
ALTER TABLE teams add column created_by int;
create table if not exists user_teams(
id int primary key auto_increment,
user_id int,
foreign key (user_id) references users(id),
team_id int,
foreign key (team_id) references teams(id)

);

CREATE TABLE IF NOT EXISTS trips (
    id int AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE not null,
    end_date DATE not null,
    total_budget DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    active_yn BOOLEAN DEFAULT TRUE,
    is_delete BOOLEAN DEFAULT FALSE,
    team_id INT,
    created_by int,
    foreign key(created_by) references users(id),
    FOREIGN KEY (team_id) REFERENCES teams(id)
);


CREATE TABLE IF NOT EXISTS destinations (
    id int AUTO_INCREMENT PRIMARY KEY,
    trip_id int NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL, -- ATTRACTION, RESTAURANT, HOTEL, ACTIVITY
    location VARCHAR(255),
    estimated_cost DECIMAL(10, 2),
    notes TEXT,
    hotel VARCHAR(255),
    FOREIGN KEY (trip_id) REFERENCES trips(id)
);

CREATE TABLE IF NOT EXISTS itinerary_items (
    id int AUTO_INCREMENT PRIMARY KEY,
    trip_id int NOT NULL,
    destination_id int NOT NULL,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    notes TEXT,
    FOREIGN KEY (trip_id) REFERENCES trips(id),
    FOREIGN KEY (destination_id) REFERENCES destinations(id)
);

CREATE TABLE IF NOT EXISTS expenses (
    id int AUTO_INCREMENT PRIMARY KEY,
    trip_id int NOT NULL,
    title VARCHAR(255) NOT NULL,
    notes TEXT,
    paid_by_user_id int NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trip_id) REFERENCES trips(id),
    FOREIGN KEY (paid_by_user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS messages (
    id int AUTO_INCREMENT PRIMARY KEY,
    trip_id int NOT NULL,
    user_id int NOT NULL,
    team_id int NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trip_id) REFERENCES trips(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (team_id) REFERENCES teams(id)
);


INSERT INTO users (name, email, phone,password) VALUES 
('Alice', 'alice@test.com','1234567', 'pass123'),
('Bob', 'bob@test.com','1234567', 'pass456'),
('Charlie', 'charlie@test.com', '1234567','pass789');

INSERT INTO users (name,email,phone,password) VALUES
('Kamleshq','kamleshq@test.com','9876543210','pass123'),
('Rahul','rahul@test.com','9876543211','pass123'),
('Priya','priya@test.com','9876543212','pass123');

INSERT INTO teams (team_name) VALUES
('Goa Squad'),
('Himalayan Riders'),
('Beach Explorers');

INSERT INTO user_teams (user_id,team_id) VALUES
(1,1),
(2,1),
(3,1),
(2,2),
(3,3);

INSERT INTO trips (title,description,start_date,end_date,total_budget,team_id,created_by)
VALUES
('Goa Adventure','Trip to Goa with friends','2026-04-10','2026-04-15',50000,1,1),
('Manali Bike Trip','Bike ride in Manali','2026-05-01','2026-05-07',70000,2,2);

INSERT INTO destinations (trip_id,name,type,location,estimated_cost,notes,hotel)
VALUES
(1,'Baga Beach','ATTRACTION','Goa',1000,'Beach activities','Sea View Resort'),
(1,'Tito Club','ACTIVITY','Goa',2000,'Nightlife',''),
(2,'Rohtang Pass','ATTRACTION','Manali',1500,'Snow view','Mountain Stay'),
(2,'Solang Valley','ACTIVITY','Manali',1200,'Adventure sports','');

INSERT INTO itinerary_items (trip_id,destination_id,date,start_time,end_time,notes)
VALUES
(1,1,'2026-04-10','10:00:00','14:00:00','Beach fun'),
(1,2,'2026-04-10','20:00:00','23:00:00','Night club'),
(2,3,'2026-05-02','09:00:00','13:00:00','Snow trip'),
(2,4,'2026-05-03','11:00:00','15:00:00','Paragliding');


INSERT INTO expenses (trip_id,title,notes,paid_by_user_id)
VALUES
(1,'Hotel Booking','Paid for hotel stay',1),
(1,'Dinner','Dinner at beach shack',2),
(2,'Bike Rent','Rented bikes for trip',2);

INSERT INTO messages (trip_id,user_id,team_id,message)
VALUES
(1,1,1,'Hey guys ready for Goa trip?'),
(1,2,1,'Yes! Let us finalize itinerary'),
(1,3,1,'I will check hotels'),
(2,2,2,'Manali trip planning started');


CREATE TABLE expense_splits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    expense_id INT,
    user_id INT,
    amount DECIMAL(10,2),
    FOREIGN KEY (expense_id) REFERENCES expenses(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

ALTER TABLE expenses ADD amount DECIMAL(10,2);
select * from expenses where id=7;

SELECT * FROM user_teams;