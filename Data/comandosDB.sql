CREATE DATABASE Fintech;

USE Fintech;

DROP TABLE clients;
CREATE TABLE clients(
	id_client INT PRIMARY KEY AUTO_INCREMENT,
	name VARCHAR(100),
	identification VARCHAR(50),
	address VARCHAR(100),
	phone_number VARCHAR(50),
	email VARCHAR(50)
);

DROP TABLE billings;;
CREATE TABLE billings(
	id_billing INT PRIMARY KEY AUTO_INCREMENT,
	bill_number VARCHAR(50),
	period_billing VARCHAR(50),
	amount_billing INT,
	paid_amount INT,
	client_id INT,
	FOREIGN KEY (client_id) REFERENCES clients(id_client)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

DROP TABLE transactions;
CREATE TABLE transactions(
	id_transaction INT PRIMARY KEY AUTO_INCREMENT,
	dateTime_transaction DATETIME,
	amount_transaction INT,
	status_transaction VARCHAR(50),
	type_transaction VARCHAR(50),
	use_platform VARCHAR(50),
	client_id INT,
	billing_id INT,
	FOREIGN KEY (client_id) REFERENCES clients(id_client)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    FOREIGN KEY (billing_id) REFERENCES billings(id_billing)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

SELECT * FROM clients;
SELECT * FROM billings;
SELECT * FROM transactions;

INSERT INTO clients (id_client, name, identification, address, phone_number, email) VALUES
(999,'cristiano ronaldo', 1025760075, 'cra 70 laureles', '3197338902', 'cristiano@uni.edu')

