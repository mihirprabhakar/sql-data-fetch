create table user (
    id VARCHAR(50) primary key not null,
    username VARCHAR(50) unique,
    email VARCHAR(50) not null unique,
    password VARCHAR(50) not null
);